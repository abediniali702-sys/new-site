import { useRouter } from 'next/router';
import i18next from 'i18next';
export default function LanguageSwitcher() {
  const router = useRouter();
  const changeLanguage = (lng) => {
    i18next.changeLanguage(lng);
    router.reload();
  };
  return (
    <div>
      <button onClick={() => changeLanguage('fa')} className="mx-2">FA</button>
      <button onClick={() => changeLanguage('en')} className="mx-2">EN</button>
    </div>
  );
}