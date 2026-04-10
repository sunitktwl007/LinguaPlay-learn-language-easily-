export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-dark/10 to-transparent dark:from-gray-900/50 border-t border-white/10 dark:border-gray-700/50 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-nunito font-bold text-lg gradient-text mb-2">LinguaPlay</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Learning languages made fun and interactive.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><a href="/" className="hover:text-primary transition">Home</a></li>
              <li><a href="#" className="hover:text-primary transition">Privacy</a></li>
              <li><a href="#" className="hover:text-primary transition">Terms</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-600 hover:text-primary dark:text-gray-300 transition">Twitter</a>
              <a href="#" className="text-gray-600 hover:text-primary dark:text-gray-300 transition">Discord</a>
              <a href="#" className="text-gray-600 hover:text-primary dark:text-gray-300 transition">GitHub</a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 dark:border-gray-700/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-400">
            <p>© 2026 LinguaPlay. All rights reserved.</p>
            <p className="text-xs mt-4 md:mt-0">
              Developed by <span className="font-semibold text-primary">Sunit Katuwal</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
