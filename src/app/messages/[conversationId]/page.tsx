
import type { Metadata } from 'next';
import { getMessagesForConversation, getUserById } from '@/lib/placeholder-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface ConversationPageProps {
  params: { conversationId: string };
}

export async function generateMetadata({ params }: ConversationPageProps): Promise<Metadata> {
  const conversationId = params.conversationId;
  // In a real app, fetch conversation details to get participant names for the title
  // For mock, use a generic title.
  // Example: const conversation = await getConversationById(conversationId);
  // const otherParticipant = conversation.participants.find(p => p.id !== currentUserId);
  // title: `Mesajlaşma: ${otherParticipant?.username || 'Kullanıcı'} - PixiumGame`
  
  // For mock, we might try to parse user IDs from conversationId if it's structured that way
  const ids = conversationId.split('_');
  let otherUserName = "Kullanıcı";
  if (ids.length === 2) {
    // This is a very naive approach and depends on knowing which ID is the "other" user
    // A proper solution would fetch conversation details.
    // For now, let's assume the first ID is one user, and the second is another.
    // We can't know who the "current" user is here without more context.
    const user1 = await getUserById(ids[0]);
    const user2 = await getUserById(ids[1]);
    // This title will be generic until we can determine the "other" participant relative to current user
    if (user1 && user2) {
        otherUserName = `${user1.username} & ${user2.username}`;
    } else if (user1) {
        otherUserName = user1.username;
    } else if (user2) {
        otherUserName = user2.username;
    }
  }


  return {
    title: `Mesajlaşma: ${otherUserName} - PixiumGame`,
    description: `PixiumGame üzerinde özel mesajlaşma.`,
  };
}

export default async function ConversationPage({ params }: ConversationPageProps) {
  const conversationId = params.conversationId;
  // const messages = await getMessagesForConversation(conversationId); // Data fetching for server component

  // To display actual messages, a client component `MessageView.tsx` would be used here,
  // fetching messages client-side or receiving them as props if this page itself were client-side.

  // For now, this page will be a placeholder.
  const ids = conversationId.split('_');
  let otherParticipantName = "Diğer Kullanıcı";
  if (ids.length === 2) {
    // This is a rough way to get a name, ideally fetch conversation details
    const user1 = await getUserById(ids[0]);
    const user2 = await getUserById(ids[1]);
     // This logic is flawed as we don't know the current user.
     // For a placeholder, we can just list both or a generic term.
    if (user1 && user2) {
        otherParticipantName = `${user1.username} & ${user2.username}`;
    } else if (user1) {
        otherParticipantName = user1.username;
    } else if (user2) {
        otherParticipantName = user2.username;
    }
  }


  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="shadow-xl">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/messages">
                        <ArrowLeft className="h-5 w-5" />
                        <span className="sr-only">Gelen Kutusuna Dön</span>
                    </Link>
                </Button>
                <CardTitle className="font-headline text-2xl text-primary flex items-center">
                    <MessageCircle className="h-6 w-6 mr-2" />
                    Sohbet: {otherParticipantName}
                </CardTitle>
            </div>
            {/* Placeholder for more actions like user profile link, block user etc. */}
          </div>
        </CardHeader>
        <CardContent className="p-6 md:p-8 text-center min-h-[300px] flex flex-col items-center justify-center">
          <MessageCircle className="h-16 w-16 text-muted-foreground opacity-50 mb-4" />
          <p className="text-muted-foreground">
            Mesaj görüntüleme özelliği geliştirme aşamasındadır.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Yakında burada bu konuşmadaki mesajları görebileceksiniz.
          </p>
          {/* 
            Placeholder for where MessageView component would go.
            It would list messages and include a MessageInput form.
          */}
        </CardContent>
      </Card>
    </div>
  );
}
