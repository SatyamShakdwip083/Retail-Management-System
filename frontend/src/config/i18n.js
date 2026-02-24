/**
 * i18n base - extensible translations
 */
export const locales = {
  en: { name: 'English', dir: 'ltr' },
  hi: { name: 'हिन्दी', dir: 'ltr' },
};

export const messages = {
  en: {
    app: { title: 'FashionHub Retail' },
    nav: {
      dashboard: 'Dashboard',
      products: 'Products',
      orders: 'Orders',
      newOrder: 'New Order',
      customers: 'Customers',
      inventory: 'Inventory',
      track: 'Track Order',
      analytics: 'Analytics',
      signOut: 'Sign Out',
    },
    common: { loading: 'Loading...', error: 'An error occurred' },
  },
  hi: {
    app: { title: 'FashionHub रिटेल' },
    nav: {
      dashboard: 'डैशबोर्ड',
      products: 'उत्पाद',
      orders: 'ऑर्डर',
      newOrder: 'नया ऑर्डर',
      customers: 'ग्राहक',
      inventory: 'इन्वेंटरी',
      track: 'ऑर्डर ट्रैक करें',
      analytics: 'विश्लेषण',
      signOut: 'साइन आउट',
    },
    common: { loading: 'लोड हो रहा है...', error: 'एक त्रुटि हुई' },
  },
};

export const getLocale = () => localStorage.getItem('locale') || 'en';
export const setLocale = (code) => {
  localStorage.setItem('locale', code);
  document.documentElement.lang = code;
  document.documentElement.dir = locales[code]?.dir || 'ltr';
  return code;
};

export const t = (locale, path) => {
  const parts = path.split('.');
  let v = messages[locale] || messages.en;
  for (const p of parts) {
    v = v?.[p];
  }
  return v ?? path;
};
