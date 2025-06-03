
'use client';

import { useEffect, useState } from 'react';
import type { Metadata } from 'next';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { getConversationsForUser, mockUsers, mockDirectMessages, mockConversations, createConversationId } from '@/lib/placeholder-data'; // Added mockDirectMessages, mockConversations, createConversationId
import type { Conversation, User, DirectMessage } from '@/types';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Mail, Inbox, UserPlus, MessageSquarePlus, Loader2, AlertCircle, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';


const newMessageSchema = z.object({
  recipientUsername: z.string().min(1, { message: "Alıcı kullanıcı adı boş olamaz." }),
  content: z.string().min(1, { message: "Mesaj içeriği boş olamaz." }).max(2000, { message: "Mesaj en fazla 2000 karakter olabilir."}),
});
type NewMessageFormValues = z.infer<typeof newMessageSchema>;


export default function MessagesPage() {
  const currentUser = useCurrentUser();
  const router = useRouter();
  const { toast } = useToast();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isNewMessageDialogOpen, setIsNewMessageDialogOpen] = useState(false);

  const newMessageForm = useForm<NewMessageFormValues>({
    resolver: zodResolver(newMessageSchema),
    defaultValues: {
      recipientUsername: '',
      content: '',
    },
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
       document.title = 'Mesajlarım - PixiumGame';
    }
  }, []);

  const fetchUserConversations = async (userId: string) => {
    setIsLoading(true);
    const userConversations = await getConversationsForUser(userId);
    setConversations(userConversations);
    setIsLoading(false);
  };

  useEffect(() => {
    if (currentUser === undefined) return; 

    if (!currentUser) {
      router.push('/login?redirect=/messages');
    } else {
      fetchUserConversations(currentUser.id);
    }
  }, [currentUser, router]);

  // Listen for custom event to refresh conversations after a new message is sent from a conversation detail page
  useEffect(() => {
    const handleConversationUpdate = (event: Event) => {
      if (currentUser) {
        // Check if the updated conversation involves the current user
        const detail = (event as CustomEvent).detail;
        if (detail && detail.conversationId) {
            const conv = mockConversations.find(c => c.id === detail.conversationId);
            if (conv && conv.participantIds.includes(currentUser.id)) {
                 fetchUserConversations(currentUser.id);
            }
        } else {
            // If no specific ID, just refresh all for simplicity in mock
            fetchUserConversations(currentUser.id);
        }
      }
    };
    window.addEventListener('conversationUpdated', handleConversationUpdate);
    return () => {
      window.removeEventListener('conversationUpdated', handleConversationUpdate);
    };
  }, [currentUser]);


  const handleCreateNewMessage = async (values: NewMessageFormValues) => {
    if (!currentUser) {
      toast({ title: "Hata", description: "Mesaj göndermek için giriş yapmalısınız.", variant: "destructive" });
      return;
    }

    const recipient = mockUsers.find(u => u.username.toLowerCase() === values.recipientUsername.toLowerCase());

    if (!recipient) {
      newMessageForm.setError("recipientUsername", { type: "manual", message: "Bu kullanıcı adına sahip bir kullanıcı bulunamadı." });
      return;
    }

    if (recipient.id === currentUser.id) {
      newMessageForm.setError("recipientUsername", { type: "manual", message: "Kendinize mesaj gönderemezsiniz." });
      return;
    }

    const conversationId = createConversationId(currentUser.id, recipient.id);
    
    const newMessage: DirectMessage = {
      id: `dm_new_${Date.now()}`,
      conversationId: conversationId,
      senderId: currentUser.id,
      receiverId: recipient.id,
      content: values.content.trim(),
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    mockDirectMessages.push(newMessage);

    let existingConversation = mockConversations.find(c => c.id === conversationId);
    if (existingConversation) {
      existingConversation.lastMessage = {
        content: newMessage.content,
        timestamp: newMessage.timestamp,
        senderId: newMessage.senderId,
      };
    } else {
      const participantsData = [
        { id: currentUser.id, username: currentUser.username, avatarUrl: currentUser.avatarUrl, dataAiHint: currentUser.dataAiHint },
        { id: recipient.id, username: recipient.username, avatarUrl: recipient.avatarUrl, dataAiHint: recipient.dataAiHint },
      ].sort((a, b) => a.id.localeCompare(b.id));

      mockConversations.push({
        id: conversationId,
        participantIds: participantsData.map(p => p.id),
        participants: participantsData,
        lastMessage: {
          content: newMessage.content,
          timestamp: newMessage.timestamp,
          senderId: newMessage.senderId,
        },
      });
    }
    
    toast({ title: "Mesaj Gönderildi", description: `${recipient.username} adlı kullanıcıya mesajınız gönderildi.` });
    setIsNewMessageDialogOpen(false);
    newMessageForm.reset();
    // fetchUserConversations(currentUser.id); // Refresh conversation list
    router.push(`/messages/${conversationId}`); // Navigate to the new/updated conversation
  };


  if (currentUser === undefined || isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Mesajlarınız yükleniyor...</p>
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
                <p className="text-muted-foreground mb-4">Mesajlarınızı görüntülemek için lütfen giriş yapın.</p>
                <Button onClick={() => router.push('/login?redirect=/messages')}>Giriş Yap</Button>
            </CardContent>
        </Card>
      </div>
    );
  }
  
  const getOtherParticipant = (conv: Conversation, currentUserId: string): Pick<User, 'id' | 'username' | 'avatarUrl' | 'dataAiHint'> | undefined => {
    return conv.participants.find(p => p.id !== currentUserId);
  };


  return (
    <div className="container mx-auto px-2 sm:px-4 py-8">
      <Card className="shadow-xl max-w-4xl mx-auto">
        <CardHeader className="border-b pb-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-primary/10 rounded-full">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <div>
                <CardTitle className="font-headline text-3xl text-primary">Mesajlarım</CardTitle>
                <CardDescription className="text-muted-foreground mt-0.5">Tüm özel konuşmalarınız.</CardDescription>
              </div>
            </div>
            <Dialog open={isNewMessageDialogOpen} onOpenChange={setIsNewMessageDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <MessageSquarePlus className="h-4 w-4 mr-2" /> Yeni Mesaj
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                  <DialogTitle className="font-headline text-2xl text-primary">Yeni Özel Mesaj</DialogTitle>
                  <DialogDescription>
                    Bir kullanıcıya özel mesaj gönderin.
                  </DialogDescription>
                </DialogHeader>
                <Form {...newMessageForm}>
                  <form onSubmit={newMessageForm.handleSubmit(handleCreateNewMessage)} className="space-y-4 py-2">
                    <FormField
                      control={newMessageForm.control}
                      name="recipientUsername"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel htmlFor="recipientUsername">Alıcı Kullanıcı Adı</FormLabel>
                          <FormControl>
                            <Input id="recipientUsername" placeholder="Kullanıcı adı girin..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={newMessageForm.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel htmlFor="messageContent">Mesajınız</FormLabel>
                          <FormControl>
                            <Textarea
                              id="messageContent"
                              placeholder="Mesajınızı buraya yazın..."
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <DialogFooter className="pt-2">
                       <DialogClose asChild>
                         <Button type="button" variant="outline">İptal</Button>
                       </DialogClose>
                      <Button type="submit" disabled={newMessageForm.formState.isSubmitting}>
                        {newMessageForm.formState.isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2"/> : <Send className="h-4 w-4 mr-2"/>}
                        Gönder
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {conversations.length === 0 ? (
            <div className="text-center py-16 px-6">
              <Inbox className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-lg text-muted-foreground">Henüz hiç konuşmanız yok.</p>
              <p className="text-sm text-muted-foreground mt-2">
                "Yeni Mesaj" butonunu kullanarak bir konuşma başlatın veya bir kullanıcı profiline giderek mesaj gönderin.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {conversations.map((conv) => {
                const otherParticipant = getOtherParticipant(conv, currentUser.id);
                if (!otherParticipant) return null; 

                return (
                  <li key={conv.id}>
                    <Link
                      href={`/messages/${conv.id}`}
                      className={cn(
                        "block p-4 hover:bg-muted/50 transition-colors",
                        (conv.unreadCount || 0) > 0 && "bg-primary/5 hover:bg-primary/10"
                      )}
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={otherParticipant.avatarUrl || `https://placehold.co/48x48.png`} alt={otherParticipant.username} data-ai-hint={otherParticipant.dataAiHint || "user avatar"}/>
                          <AvatarFallback>{otherParticipant.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h4 className={cn(
                              "text-base font-semibold text-foreground truncate",
                              (conv.unreadCount || 0) > 0 && "text-primary font-bold"
                            )}>
                              {otherParticipant.username}
                            </h4>
                            {conv.lastMessage && (
                              <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                                {formatDistanceToNow(new Date(conv.lastMessage.timestamp), { addSuffix: true, locale: tr })}
                              </span>
                            )}
                          </div>
                          {conv.lastMessage && (
                            <p className={cn(
                                "text-sm text-muted-foreground truncate",
                                (conv.unreadCount || 0) > 0 && conv.lastMessage.senderId !== currentUser.id && "font-semibold text-foreground/90"
                              )}>
                              {conv.lastMessage.senderId === currentUser.id && "Siz: "}
                              {conv.lastMessage.content}
                            </p>
                          )}
                        </div>
                        {(conv.unreadCount || 0) > 0 && (
                          <div className="flex-shrink-0 ml-2">
                            <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-primary-foreground bg-primary rounded-full">
                              {conv.unreadCount}
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
