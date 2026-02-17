import es from "../locales/es.json";
import en from "../locales/en.json";
import { createContext, useContext, useEffect, useState } from "react";

const translations = { es, en } as const;

const LANGUAGE_KEY: string = "app-language";

type Language = "es" | "en";

type LanguageContextType = {
    language: Language;
    toggleLanguage: ()=>void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

type LanguageProviderProps = {
    children: React.ReactNode;
}

export default function LanguageProvider({children}:LanguageProviderProps){

    const currentLanguage = window.localStorage.getItem(LANGUAGE_KEY);
    const storedLanguage  = currentLanguage==='es' ? 'es' : 'en';

    const [language,setLanguage] = useState<Language>(storedLanguage);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === "es" ? "en" : "es"));
    };
    
    const t = (key: string): string => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (translations[language] as any)[key] || key;
    };

    useEffect(() => {
        const root = document.documentElement;
        if (language === 'es'){
            root.classList.add('es');
        }else{
            root.classList.remove('es');
        }
       window.localStorage.setItem(LANGUAGE_KEY, language);
    }, [language]);

    const value:LanguageContextType =  {language, toggleLanguage, t}

    return <LanguageContext.Provider value={value}>
        {children}
    </LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage(){
    const ctx = useContext(LanguageContext);
    if(!ctx){
        throw new Error("useLanguage debe usarse dentro de un LanguageProvider");
    }
    return ctx;
}