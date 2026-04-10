import axios from 'axios';

// Free translation API (LibreTranslate)
export const translateText = async (text, sourceLang, targetLang) => {
  try {
    const response = await axios.post('https://libretranslate.de/translate', {
      q: text,
      source: sourceLang,
      target: targetLang,
    });

    return response.data.translatedText;
  } catch (error) {
    console.error('Translation error:', error.message);
    throw new Error('Translation failed');
  }
};

// Generate mock translated text (fallback)
export const mockTranslate = (text, sourceLang, targetLang) => {
  const mockTranslations = {
    'en-ja': { hello: 'こんにちは', goodbye: 'さようなら', thank: 'ありがとう' },
    'en-es': { hello: 'Hola', goodbye: 'Adiós', thank: 'Gracias' },
    'en-hi': { hello: 'नमस्ते', goodbye: 'अलविदा', thank: 'धन्यवाद' },
  };

  const key = `${sourceLang}-${targetLang}`;
  const lower = text.toLowerCase();

  if (mockTranslations[key] && mockTranslations[key][lower]) {
    return mockTranslations[key][lower];
  }

  // Fallback
  return `[${targetLang.toUpperCase()}] ${text}`;
};
