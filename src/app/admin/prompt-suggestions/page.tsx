import PromptSuggestionClient from '@/components/admin/PromptSuggestionClient';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';
// This page should ideally be protected for admin users only.
// For this scaffold, it's publicly accessible for demonstration.

export default function PromptSuggestionsPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <Card className="shadow-xl">
        <CardHeader className="text-center">
          <div className="inline-flex items-center justify-center bg-accent/20 p-3 rounded-full mb-4 mx-auto">
            <Lightbulb className="h-10 w-10 text-accent" />
          </div>
          <CardTitle className="font-headline text-4xl text-primary">AI İstem Önerileri</CardTitle>
          <CardDescription className="text-muted-foreground mt-2 text-lg">
            Sohbeti teşvik etmek için trend konulara ve kullanıcı ilgi alanlarına göre ilgi çekici forum istemleri oluşturun.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <PromptSuggestionClient />
        </CardContent>
      </Card>
    </div>
  );
}

export const metadata = {
  title: 'AI İstem Önerileri - PixiumGame Admin',
  description: 'Yapay zeka kullanarak forum tartışma istemleri oluşturma aracı.',
};
