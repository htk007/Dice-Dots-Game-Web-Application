import DiceDotsDuelGame from '@/components/game/DiceDotsDuelGame';
import LanguageSwitcher from '@/components/i18n/LanguageSwitcher';
import { LanguageProvider } from '@/context/LanguageContext';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <LanguageProvider>
      <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
        <div className="absolute top-4 right-4">
          <LanguageSwitcher />
        </div>
        <DiceDotsDuelGame />
        <Toaster />
      </main>
    </LanguageProvider>
  );
}
