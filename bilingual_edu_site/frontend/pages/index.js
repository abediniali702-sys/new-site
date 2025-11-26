import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher';
export default function Home() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="p-4 flex justify-between bg-white shadow">
        <span className="text-xl font-bold">{t('siteName')}</span>
        <LanguageSwitcher />
      </nav>
      <main className="p-10 text-center">
        <h1 className="text-3xl font-bold mb-4">{t('welcomeTitle')}</h1>
        <p>{t('welcomeDesc')}</p>
      </main>
    </div>
  );
}