import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const mockTranslations = {
  'hello': { ja: 'こんにちは', es: 'Hola', hi: 'नमस्ते' },
  'goodbye': { ja: 'さようなら', es: 'Adiós', hi: 'अलविदा' },
  'thank you': { ja: 'ありがとう', es: 'Gracias', hi: 'धन्यवाद' },
  'good morning': { ja: 'おはよう', es: 'Buenos días', hi: 'सुप्रभात' },
};

export default function Translate() {
  const [inputText, setInputText] = useState('');
  const [fromLang, setFromLang] = useState('en');
  const [toLang, setToLang] = useState('ja');
  const [translatedText, setTranslatedText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      toast.error('Please enter text to translate');
      return;
    }

    setLoading(true);
    // Mock translation
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lower = inputText.toLowerCase().trim();
    const langMap = { ja: 'ja', es: 'es', hi: 'hi' };
    const translated = mockTranslations[lower]?.[langMap[toLang]] || `[${toLang.toUpperCase()}] ${inputText}`;

    setTranslatedText(translated);
    setLoading(false);
    toast.success('Translation complete!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-nunito font-bold text-4xl gradient-text mb-2">Translate 🔄</h1>
          <p className="text-gray-600 dark:text-gray-400">Translate text instantly</p>
        </motion.div>

        <motion.div
          className="glass rounded-2xl p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input */}
            <div>
              <label className="block text-sm font-semibold mb-3">From</label>
              <select
                value={fromLang}
                onChange={(e) => setFromLang(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 dark:bg-gray-800/50 mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="en">English</option>
                <option value="ja">Japanese</option>
                <option value="es">Spanish</option>
                <option value="hi">Hindi</option>
              </select>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type text to translate..."
                className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/10 dark:bg-gray-800/50 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary min-h-[240px] resize-none"
              />
            </div>

            {/* Output */}
            <div>
              <label className="block text-sm font-semibold mb-3">To</label>
              <select
                value={toLang}
                onChange={(e) => setToLang(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 dark:bg-gray-800/50 mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="ja">Japanese</option>
                <option value="es">Spanish</option>
                <option value="hi">Hindi</option>
                <option value="en">English</option>
              </select>

              <div className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 dark:bg-gray-800/30 min-h-[240px] flex items-start pt-4">
                <motion.p
                  key={translatedText}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-gray-600 dark:text-gray-300"
                >
                  {translatedText || 'Translation will appear here...'}
                </motion.p>
              </div>
            </div>
          </div>

          {/* Translate Button */}
          <div className="mt-8 flex justify-center">
            <motion.button
              onClick={handleTranslate}
              disabled={loading}
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition disabled:opacity-50"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? 'Translating...' : 'Translate'}
            </motion.button>
          </div>
        </motion.div>

        {/* Suggestions */}
        <motion.div
          className="mt-12 glass rounded-2xl p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-nunito font-bold text-lg mb-4">Try these phrases:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.keys(mockTranslations).map((phrase) => (
              <motion.button
                key={phrase}
                onClick={() => {
                  setInputText(phrase);
                  setTranslatedText('');
                }}
                className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition capitalize text-sm"
                whileHover={{ scale: 1.05 }}
              >
                {phrase}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
