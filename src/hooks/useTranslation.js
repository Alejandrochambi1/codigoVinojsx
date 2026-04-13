import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { translations } from '../i18n/translations';

export const useTranslation = () => {
  const { idioma } = useContext(ThemeContext);

  // Esta es la función "t" que busca el texto según el idioma
  const t = (key) => {
    return translations[idioma]?.[key] || key;
  };

  return { t, idioma };
};