
import React from 'react';
import { Code, Database, Server } from 'lucide-react';

const About = () => {
  const skills = [
    {
      icon: Code,
      title: 'Frontend',
      description: 'Next.js, React, TypeScript, Tailwind CSS',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Server,
      title: 'Backend',
      description: 'Node.js, Express, NestJS, Prisma',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Database,
      title: 'Базы данных',
      description: 'PostgreSQL, MongoDB, Redis',
      gradient: 'from-green-500 to-blue-500'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
              О себе
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Привет! Я фуллстек разработчик с 2-летним коммерческим опытом. 
            Специализируюсь на создании современных веб-приложений с красивым 
            интерфейсом и надежной серверной частью.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600 hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${skill.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <skill.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-200">
                {skill.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {skill.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block p-8 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 border border-blue-200 dark:border-gray-600">
            <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">
              Мой подход к разработке
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
              Я верю в создание не просто функциональных, но и красивых решений. 
              Каждый проект для меня - это возможность применить новейшие технологии 
              и лучшие практики разработки для достижения идеального результата.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
