import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SUPPORTED_LANGUAGES } from "@/lib/constants";

export default function LanguageSwitcher() {
  const [currentLanguage, setCurrentLanguage] = useState("en");

  const handleLanguageChange = (langCode: string) => {
    setCurrentLanguage(langCode);
    // TODO: Implement actual language switching logic
    console.log(`Switching to language: ${langCode}`);
  };

  return (
    <div className="flex items-center space-x-2" data-testid="language-switcher">
      {SUPPORTED_LANGUAGES.map((lang, index) => (
        <div key={lang.code} className="flex items-center">
          <Button
            variant="ghost"
            size="sm"
            className={`text-sm ${
              currentLanguage === lang.code 
                ? 'text-electric' 
                : 'text-gray-400 hover:text-white'
            } transition-colors`}
            onClick={() => handleLanguageChange(lang.code)}
            data-testid={`language-option-${lang.code}`}
          >
            {lang.label}
          </Button>
          {index < SUPPORTED_LANGUAGES.length - 1 && (
            <div className="text-gray-600 mx-1">|</div>
          )}
        </div>
      ))}
    </div>
  );
}
