
import { useState, useEffect, createContext, useContext } from 'react';

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export const languages: Language[] = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "pt", name: "Português", flag: "🇧🇷" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "sw", name: "Kiswahili", flag: "🇰🇪" },
  { code: "am", name: "አማርኛ", flag: "🇪🇹" },
  { code: "yo", name: "Yorùbá", flag: "🇳🇬" },
];

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  availableLanguages: Language[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    // Return a default implementation if context is not available
    const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]);
    
    useEffect(() => {
      const savedLanguage = localStorage.getItem('selectedLanguage');
      if (savedLanguage) {
        const found = languages.find(lang => lang.code === savedLanguage);
        if (found) {
          setCurrentLanguage(found);
        }
      }
    }, []);

    const setLanguage = (language: Language) => {
      setCurrentLanguage(language);
      localStorage.setItem('selectedLanguage', language.code);
      console.log(`Language changed to: ${language.name} (${language.code})`);
    };

    return {
      currentLanguage,
      setLanguage,
      availableLanguages: languages,
    };
  }
  return context;
};
