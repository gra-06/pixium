
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { Cookie } from 'lucide-react';
import Link from 'next/link';

const COOKIE_CONSENT_KEY = 'cookieConsentDismissed_nexusHub_v1'; // Added versioning

const CookieConsentBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check localStorage only on the client side
    const consentDismissed = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consentDismissed) {
      // Delay showing the banner slightly to avoid hydration issues and let page load
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'true');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[101] p-4 md:p-6 animate-in slide-in-from-bottom-12 duration-500"> {/* Increased z-index */}
      <Card className="bg-card/95 backdrop-blur-sm shadow-2xl border-border max-w-4xl mx-auto">
        <CardContent className="p-4 md:p-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Cookie className="h-8 w-8 sm:h-10 sm:w-10 text-primary flex-shrink-0" />
            <div className="flex-grow text-center sm:text-left">
              <CardTitle className="text-base md:text-lg font-headline text-foreground mb-1">Çerez Kullanımı Politikamız</CardTitle>
              <CardDescription className="text-xs md:text-sm text-muted-foreground">
                Nexus Hub olarak sitemizde size daha iyi bir kullanıcı deneyimi sunmak, tercihlerinizi hatırlamak ve site trafiğimizi analiz etmek için çerezleri kullanıyoruz. 
                Sitemizi kullanmaya devam ederek çerez kullanımımızı kabul etmiş olursunuz. 
                Daha fazla bilgi ve çerez tercihlerinizi yönetmek için lütfen{' '}
                <Link href="/privacy-policy" className="underline hover:text-primary">Gizlilik Politikamızı</Link> inceleyin.
              </CardDescription>
            </div>
            <Button 
              onClick={handleAccept} 
              className="w-full mt-3 sm:mt-0 sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 text-sm flex-shrink-0"
            >
              Anladım ve Kabul Ediyorum
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CookieConsentBanner;
