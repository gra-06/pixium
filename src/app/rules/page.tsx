import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, Users, MessageCircle, AlertOctagon, CheckSquare, BookOpen } from 'lucide-react';

export default function RulesPage() {
  const rules = [
    { 
      icon: ShieldAlert, 
      title: "Respect and Courtesy", 
      content: "Treat all members with respect. No personal attacks, harassment, hate speech, or discriminatory remarks will be tolerated. Foster a positive and welcoming environment for everyone." 
    },
    { 
      icon: MessageCircle, 
      title: "Stay On Topic", 
      content: "Keep discussions relevant to the forum category and topic. Off-topic posts may be moved or removed. Create new topics for new discussions." 
    },
    { 
      icon: AlertOctagon, 
      title: "Prohibited Content", 
      content: "Do not post illegal, harmful, sexually explicit, or pirated content. This includes links to such content. Spam, advertising, and self-promotion are generally not allowed unless in designated areas." 
    },
    { 
      icon: CheckSquare, 
      title: "Spoiler Policy", 
      content: "Use spoiler tags for any content that might spoil games, movies, or shows for others. Clearly indicate what the spoiler is about." 
    },
    { 
      icon: Users, 
      title: "Account Responsibility", 
      content: "You are responsible for all activity on your account. Do not share your account details. Creating multiple accounts is not permitted." 
    },
     { 
      icon: BookOpen, 
      title: "Moderation and Enforcement", 
      content: "Moderators are here to help maintain a healthy community. Follow their instructions. Decisions made by moderators are to be respected. If you have an issue with a moderation action, contact an admin privately. Violations of these rules may result in warnings, content removal, temporary suspension, or permanent ban." 
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-headline text-primary">Forum Rules & Guidelines</h1>
        <p className="text-muted-foreground mt-3 text-lg">
          Please read these carefully to ensure a positive experience for all members of Nexus Hub.
        </p>
      </header>

      <div className="space-y-6">
        {rules.map((rule, index) => (
          <Card key={index} className="bg-card shadow-lg">
            <CardHeader className="flex flex-row items-center gap-3">
              <rule.icon className="h-8 w-8 text-accent flex-shrink-0" />
              <CardTitle className="font-headline text-2xl text-foreground">{rule.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/90 leading-relaxed">{rule.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-10 text-center text-muted-foreground">
        These rules are subject to change. Major updates will be announced. By participating in Nexus Hub, you agree to abide by these rules.
      </p>
    </div>
  );
}

export const metadata = {
  title: 'Forum Rules - Nexus Hub',
  description: 'Community guidelines and rules for Nexus Hub forums.',
};
