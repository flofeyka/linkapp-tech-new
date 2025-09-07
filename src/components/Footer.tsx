import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-blue-900 dark:from-gray-950 dark:to-blue-950 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                LinkApp Technologies
              </span>
            </h3>
            <p className="text-gray-300 dark:text-gray-400 max-w-md mx-auto">
              Фуллстек разработка, создающая современные веб-решения
            </p>
          </div>

          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://github.com/flofeyka"
              className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
            >
              <Github size={20} />
            </a>
            <a
              href="#"
              className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:flofey@ya.ru"
              className="w-12 h-12 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
            >
              <Mail size={20} />
            </a>
          </div>

          <div className="border-t border-gray-700 dark:border-gray-800 pt-8">
            <p className="text-gray-400 dark:text-gray-500">
              © 2025 LinkApp Technologies. Все права защищены.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
