
'use client';

import { useEffect, useState } from 'react';
import type { Metadata } from 'next';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { getConversationsForUser } from '@/lib/placeholder-data';
import type { Conversation, User } from '@/types';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Mail, Inbox, UserPlus, MessageSquarePlus, Loader2, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';
import { cn } from '@/lib/utils';

// export const metadata: Metadata = { // Cannot use generateMetadata in Client Components
//   title: 'Mesajlar - PixiumGame',
//   description: 'PixiumGame üzerindeki özel mesajlaşmalarınız.',
// };

export default function MessagesPage() {
  const currentUser = useCurrentUser();
  const router = useRouter();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (typeof document !== 'undefined') {
       document.title = 'Mesajlarım - PixiumGame';
    }
  }, []);

  useEffect(() => {
    if (currentUser === undefined) return; // Wait for currentUser to be determined

    if (!currentUser) {
      router.push('/login?redirect=/messages');
    } else {
      const fetchConversations = async () => {
        setIsLoading(true);
        const userConversations = await getConversationsForUser(currentUser.id);
        setConversations(userConversations);
        setIsLoading(false);
      };
      fetchConversations();
    }
  }, [currentUser, router]);

  if (currentUser === undefined || isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Mesajlarınız yükleniyor...</p>
      </div>
    );
  }

  if (!currentUser) {
    // This case should ideally be handled by the redirect, but as a fallback:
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
            <Button variant="outline" size="sm" onClick={() => alert('Yeni mesaj oluşturma özelliği yakında!')}>
              <MessageSquarePlus className="h-4 w-4 mr-2" /> Yeni Mesaj
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {conversations.length === 0 ? (
            <div className="text-center py-16 px-6">
              <Inbox className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-lg text-muted-foreground">Henüz hiç konuşmanız yok.</p>
              <p className="text-sm text-muted-foreground mt-2">
                Bir kullanıcı profiline giderek mesaj göndermeye başlayabilirsiniz.
              </p>
              <Button variant="link" className="mt-4 text-primary" asChild>
                <Link href="/users">Kullanıcılara Göz At</Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {conversations.map((conv) => {
                const otherParticipant = getOtherParticipant(conv, currentUser.id);
                if (!otherParticipant) return null; // Should not happen if data is consistent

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

    