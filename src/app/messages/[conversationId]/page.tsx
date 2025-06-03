
'use client';

import { useEffect, useState, useRef } from 'react';
import type { Metadata } from 'next';
import { useParams, useRouter } from 'next/navigation';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { getMessagesForConversation, getConversationById, markConversationAsRead, getUserById, mockUsers, mockDirectMessages, mockConversations } from '@/lib/placeholder-data';
import type { DirectMessage, Conversation, User as UserType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft, Send, Loader2, Info, AlertCircle, MessageCircle, Paperclip, Smile, Camera } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';


const replySchema = z.object({
  content: z.string().min(1, { message: "Mesaj boş olamaz." }).max(2000, {message: "Mesaj en fazla 2000 karakter olabilir."}),
});
type ReplyFormValues = z.infer<typeof replySchema>;

export default function ConversationPage() {
  const router = useRouter();
  const params = useParams();
  const conversationId = params.conversationId as string;
  const currentUser = useCurrentUser();
  const { toast } = useToast();

  const [conversation, setConversation] = useState<Conversation | null | undefined>(undefined);
  const [messages, setMessages] = useState<DirectMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [otherParticipant, setOtherParticipant] = useState<Pick<UserType, 'id' | 'username' | 'avatarUrl' | 'dataAiHint'> | null>(null);
  const [isSending, setIsSending] = useState(false);

  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const form = useForm<ReplyFormValues>({
    resolver: zodResolver(replySchema),
    defaultValues: {
      content: '',
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);


  useEffect(() => {
    if (currentUser === undefined) return; 

    if (!currentUser) {
      router.push(`/login?redirect=/messages/${conversationId}`);
      return;
    }

    const fetchConversationData = async () => {
      setIsLoading(true);
      try {
        const convData = await getConversationById(conversationId, currentUser.id);
        setConversation(convData || null);

        if (convData) {
          const participant = convData.participants.find(p => p.id !== currentUser.id);
          setOtherParticipant(participant || null);
          if (participant) {
            document.title = `Mesajlaşma: ${participant.username} - PixiumGame`;
          } else {
             document.title = 'Konuşma Bulunamadı - PixiumGame';
          }

          const msgs = await getMessagesForConversation(conversationId);
          setMessages(msgs);
          await markConversationAsRead(conversationId, currentUser.id);
        } else {
          document.title = 'Konuşma Bulunamadı - PixiumGame';
        }
      } catch (error) {
        console.error("Mesajlar yüklenirken hata:", error);
        toast({ title: "Hata", description: "Mesajlar yüklenirken bir sorun oluştu.", variant: "destructive"});
        setConversation(null);
      }
      setIsLoading(false);
    };

    if (conversationId) {
      fetchConversationData();
    }
  }, [conversationId, currentUser, router, toast]);

  const handleReplySubmit = async (values: ReplyFormValues) => {
    if (!values.content.trim() || !currentUser || !conversation || !otherParticipant) return;

    setIsSending(true);
    
    const newMessage: DirectMessage = {
      id: `dm_new_${Date.now()}`,
      conversationId: conversation.id,
      senderId: currentUser.id,
      receiverId: otherParticipant.id,
      content: values.content.trim(),
      timestamp: new Date().toISOString(),
      isRead: false, // Receiver hasn't read it yet
    };

    // Mock adding to placeholder-data (in a real app, this would be an API call)
    mockDirectMessages.push(newMessage);

    // Update conversation's lastMessage (important for conversation list)
    const convIndex = mockConversations.findIndex(c => c.id === conversation.id);
    if (convIndex !== -1) {
      mockConversations[convIndex].lastMessage = {
        content: newMessage.content,
        timestamp: newMessage.timestamp,
        senderId: newMessage.senderId,
      };
      // Manually trigger an event that the conversation list page might listen to
      window.dispatchEvent(new CustomEvent('conversationUpdated', { detail: { conversationId: conversation.id }}));
    }
    
    setMessages(prev => [...prev, newMessage]);
    form.reset({ content: '' });
    toast({title: "Mesaj Gönderildi"});
    setIsSending(false);
    scrollToBottom();
  };

  if (currentUser === undefined || isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Konuşma yükleniyor...</p>
      </div>
    );
  }

  if (!currentUser) {
     return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-md mx-auto shadow-xl">
            <CardHeader className="items-center text-center">
                <AlertCircle className="h-12 w-12 text-destructive mb-2" />
                <CardTitle className="text-2xl font-headline">Erişim Reddedildi</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">Bu konuşmayı görüntülemek için lütfen giriş yapın.</p>
                <Button onClick={() => router.push(`/login?redirect=/messages/${conversationId}`)}>Giriş Yap</Button>
            </CardContent>
        </Card>
      </div>
    );
  }

  if (conversation === null) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
         <Card className="max-w-md mx-auto shadow-xl">
            <CardHeader className="items-center">
                <Info className="h-12 w-12 text-primary mb-2" />
                <CardTitle className="text-2xl font-headline">Konuşma Bulunamadı</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">Aradığınız konuşma bulunamadı veya bu konuşmaya erişim yetkiniz yok.</p>
                <Button onClick={() => router.push('/messages')} variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2"/> Gelen Kutusuna Dön
                </Button>
            </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-2 sm:px-4 py-8">
      <Card className="shadow-xl max-w-3xl mx-auto flex flex-col h-[calc(100vh-10rem)] sm:h-[calc(100vh-12rem)]">
        <CardHeader className="border-b p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => router.push('/messages')} className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Gelen Kutusuna Dön</span>
              </Button>
              {otherParticipant && (
                 <Link href={`/profile/${otherParticipant.id}`} className="flex items-center gap-2 group">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={otherParticipant.avatarUrl || `https://placehold.co/36x36.png`} alt={otherParticipant.username} data-ai-hint={otherParticipant.dataAiHint || "user avatar"}/>
                      <AvatarFallback>{otherParticipant.username.substring(0, 1).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="font-headline text-xl text-primary group-hover:underline">{otherParticipant.username}</CardTitle>
                 </Link>
              )}
            </div>
          </div>
        </CardHeader>

        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <CardContent className="p-3 sm:p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground">
                <MessageCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Henüz mesaj yok.</p>
                <p className="text-xs">İlk mesajı göndererek konuşmayı başlatın!</p>
              </div>
            ) : (
              messages.map((msg) => {
                const isSenderCurrentUser = msg.senderId === currentUser.id;
                const senderInfo = isSenderCurrentUser ? currentUser : otherParticipant;

                return (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex items-end gap-2",
                      isSenderCurrentUser ? "justify-end" : "justify-start"
                    )}
                  >
                    {!isSenderCurrentUser && senderInfo && (
                      <Avatar className="h-8 w-8 self-end flex-shrink-0">
                        <AvatarImage src={senderInfo.avatarUrl || `https://placehold.co/32x32.png`} alt={senderInfo.username} data-ai-hint={senderInfo.dataAiHint || "user avatar"}/>
                        <AvatarFallback>{senderInfo.username.substring(0,1).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        "max-w-[70%] p-2.5 sm:p-3 rounded-xl shadow-sm",
                        isSenderCurrentUser
                          ? "bg-primary text-primary-foreground rounded-br-none"
                          : "bg-muted text-foreground rounded-bl-none"
                      )}
                    >
                      <p className="text-sm whitespace-pre-wrap break-words">{msg.content}</p>
                      <p className={cn(
                        "text-xs mt-1.5",
                        isSenderCurrentUser ? "text-primary-foreground/70 text-right" : "text-muted-foreground text-left"
                      )}>
                        {format(new Date(msg.timestamp), 'HH:mm')}
                      </p>
                    </div>
                     {isSenderCurrentUser && senderInfo && (
                      <Avatar className="h-8 w-8 self-end flex-shrink-0 opacity-0 pointer-events-none"> {}
                        <AvatarImage src={senderInfo.avatarUrl || `https://placehold.co/32x32.png`} alt={senderInfo.username} data-ai-hint={senderInfo.dataAiHint || "user avatar"}/>
                        <AvatarFallback>{senderInfo.username.substring(0,1).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </CardContent>
        </ScrollArea>

        <CardFooter className="p-3 sm:p-4 border-t mt-auto">
          <Form {...form}>
            <div className="w-full space-y-2">
              <div className="flex items-start gap-2">
                <Avatar className="h-10 w-10 flex-shrink-0 mt-1.5 hidden sm:flex">
                  <AvatarImage src={currentUser.avatarUrl || `https://placehold.co/40x40.png`} alt={currentUser.username} data-ai-hint={currentUser.dataAiHint || "user avatar"} />
                  <AvatarFallback>{currentUser.username.substring(0, 1).toUpperCase()}</AvatarFallback>
                </Avatar>
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel htmlFor="reply-content-dm" className="sr-only">Cevabınız</FormLabel>
                      <FormControl>
                        <Textarea
                          id="reply-content-dm"
                          placeholder="Bir mesaj yazın..."
                          className="flex-1 min-h-[40px] max-h-[120px] resize-none text-sm py-2.5 bg-background"
                          rows={1}
                          {...field}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              form.handleSubmit(handleReplySubmit)();
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage className="text-xs pt-1" />
                    </FormItem>
                  )}
                />
                 {/* Send button is moved below to group with other actions */}
              </div>
              <div className="flex justify-between items-center sm:pl-12"> {/* Adjusted padding for alignment with textarea */}
                <div className="flex items-center space-x-1">
                  <Button type="button" variant="ghost" size="icon" className="text-muted-foreground hover:text-primary h-8 w-8" onClick={() => toast({title: "Mock: Dosya Ekle (DM)", description: "Bu özellik yakında aktif olacaktır."})}>
                    <Paperclip className="h-4 w-4" />
                    <span className="sr-only">Dosya ekle</span>
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="text-muted-foreground hover:text-primary h-8 w-8" onClick={() => toast({title: "Mock: Emoji Ekle (DM)", description: "Bu özellik yakında aktif olacaktır."})}>
                    <Smile className="h-4 w-4" />
                    <span className="sr-only">Emoji ekle</span>
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="text-muted-foreground hover:text-primary h-8 w-8" onClick={() => toast({title: "Mock: Resim Ekle (DM)", description: "Bu özellik yakında aktif olacaktır."})}>
                    <Camera className="h-4 w-4" />
                    <span className="sr-only">Resim ekle</span>
                  </Button>
                </div>
                <Button 
                  type="button" // Changed to button to prevent form submission, will be handled by main form onSubmit
                  onClick={form.handleSubmit(handleReplySubmit)} // Call form submission handler
                  size="sm" // Made slightly smaller to match topic reply form
                  disabled={isSending || !form.formState.isValid} 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-1.5 h-auto" // Adjusted padding and height
                >
                  {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  <span className="ml-1.5">Gönder</span>
                </Button>
              </div>
            </div>
          </Form>
        </CardFooter>
      </Card>
    </div>
  );
}
