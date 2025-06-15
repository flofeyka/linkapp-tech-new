
import React from 'react';
import { Code, Database, Globe, Smartphone } from 'lucide-react';

const About = () => {
  const skills = [
    {
      category: "Frontend",
      icon: Globe,
      technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
      gradient: "from-blue-500 via-purple-500 to-pink-500"
    },
    {
      category: "Backend", 
      icon: Database,
      technologies: ["Node.js", "Express", "NestJS", "Prisma"],
      gradient: "from-green-500 via-emerald-500 to-blue-500"
    },
    {
      category: "Мобильная разработка",
      icon: Smartphone,
      technologies: ["React Native", "Flutter", "iOS", "Android"],
      gradient: "from-purple-500 via-pink-500 to-red-500"
    },
    {
      category: "Инструменты",
      icon: Code,
      technologies: ["Git", "Docker", "AWS", "Figma"],
      gradient: "from-orange-500 via-red-500 to-pink-500"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-800 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-gray-200 dark:via-blue-400 dark:to-purple-400">
              Обо мне
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Увлеченный разработчик, который превращает идеи в качественные цифровые решения
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              Мой путь в разработке
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-400">
              <p className="leading-relaxed">
                За 2 года коммерческого опыта я успел поработать над различными проектами - 
                от корпоративных веб-приложений до стартапов в сфере финтеха.
              </p>
              <p className="leading-relaxed">
                Моя специализация - создание быстрых, масштабируемых и удобных приложений 
                с использованием современного стека технологий.
              </p>
              <p className="leading-relaxed">
                Постоянно изучаю новые технологии и подходы к разработке, 
                чтобы предлагать клиентам самые эффективные решения.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
              <h4 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">
                Ключевые навыки
              </h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></span>
                  Разработка полного цикла (Frontend + Backend)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3"></span>
                  API интеграции и микросервисная архитектура
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full mr-3"></span>
                  Оптимизация производительности приложений
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-3"></span>
                  Современные подходы к разработке UI/UX
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-12 text-gray-800 dark:text-gray-200">
            Технологический стек
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-xl blur group-hover:blur-lg transition-all duration-300"></div>
                <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-6 rounded-xl border border-gray-200/50 dark:border-gray-700/50 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${skill.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                    <skill.icon className="text-white" size={24} />
                  </div>
                  <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-3">
                    {skill.category}
                  </h4>
                  <div className="space-y-2">
                    {skill.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-sm mr-2 mb-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
