import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = ({ variant = 'default', enableScrollLogic = false, isScrolled = false, mobileMenuOpen = false }) => {
  const { i18n } = useTranslation();

  // Load saved language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && savedLanguage !== i18n.language) {
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  // Desktop variant (for top navigation)
  if (variant === 'desktop') {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={() => changeLanguage('en')}
          className={`px-3 py-1 rounded-md text-[12px] font-medium transition-colors ${
            i18n.language === 'en'
              ? 'bg-[#FED541] text-black'
              : 'bg-transparent text-[#EBE8E1] hover:bg-[#EBE8E1]/10'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => changeLanguage('id')}
          className={`px-3 py-1 rounded-md text-[12px] font-medium transition-colors ${
            i18n.language === 'id'
              ? 'bg-[#FED541] text-black'
              : 'bg-transparent text-[#EBE8E1] hover:bg-[#EBE8E1]/10'
          }`}
        >
          ID
        </button>
      </div>
    );
  }

  // Mobile variant (for mobile navigation)
  if (variant === 'mobile') {
    const getTextColor = () => {
      if (enableScrollLogic) {
        if (isScrolled) {
          return 'text-black';
        } else {
          return mobileMenuOpen ? 'text-black' : 'text-white';
        }
      }
      return 'text-black';
    };

    const textColor = getTextColor();

    return (
      <div className="flex items-center gap-1">
        <button
          onClick={() => changeLanguage('en')}
          className={`px-2 py-1 rounded-md text-[10px] font-medium transition-colors ${
            i18n.language === 'en'
              ? 'bg-[#FED541] text-black'
              : `bg-transparent ${textColor} hover:bg-black/10`
          }`}
        >
          EN
        </button>
        <button
          onClick={() => changeLanguage('id')}
          className={`px-2 py-1 rounded-md text-[10px] font-medium transition-colors ${
            i18n.language === 'id'
              ? 'bg-[#FED541] text-black'
              : `bg-transparent ${textColor} hover:bg-black/10`
          }`}
        >
          ID
        </button>
      </div>
    );
  }

  // Default variant (for banner)
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => changeLanguage('en')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          i18n.language === 'en'
            ? 'bg-[#FED541] text-black'
            : 'bg-transparent text-white hover:bg-white/10'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => changeLanguage('id')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          i18n.language === 'id'
            ? 'bg-[#FED541] text-black'
            : 'bg-transparent text-white hover:bg-white/10'
        }`}
      >
        ID
      </button>
    </div>
  );
};

export default LanguageSwitcher;
