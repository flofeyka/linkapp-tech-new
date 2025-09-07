import { ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";

const Portfolio = () => {
  const projects = [
    {
      title: "MindConnect",
      description:
        "Полнофункциональное веб-приложение по оказанию психологической помощи. С чатами, звонками и ИИ",
      image: "/images/mindconnect.jpg",
      tech: ["Next.js", "Nest.js", "PostgreSQL"],
      github: "https://github.com/flofeyka/mind-connect-api",
      link: "https://mind-connect.ru",
      gradient: "from-green-500 to-purple-400",
    },
    {
      title: "O2Consulting",
      description:
        "Сайт-лендинг для большой консалтинговой компании с анимациями и адаптивным дизайном",
      image: "/images/o2consulting.png",
      tech: ["React.js", "TypeScript", "SCSS"],
      github: "https://github.com/flofeyka/consulting.git",
      link: "https://www.o2consulting.ru/",
      gradient: "from-green-500 to-blue-600",
    },
    {
      title: "СКАН",
      description:
        "React веб-приложение с авторизацией, адаптивным дизайном и API",
      image: "/images/scan.png",
      tech: ["React", "Vite", "Tailwind CSS", "Typescript"],
      github: "https://github.com/flofeyka/scan.git",
      link: "https://scan-3v54.onrender.com/",
      gradient: "from-blue-500 to-green-600",
    },
  ];

  return (
    <section
      id="portfolio"
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
              Кейсы
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Несколько проектов, которые мы разработали за время нашей работы
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-58 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center`}
                >
                  <div className="flex space-x-4">
                    <Link
                      to={project.link}
                      className="p-3 bg-white rounded-full text-gray-800 hover:scale-110 transition-transform"
                    >
                      <ExternalLink size={20} />
                    </Link>
                    <Link
                      to={project.github}
                      className="p-3 bg-white rounded-full text-gray-800 hover:scale-110 transition-transform"
                    >
                      <Github size={20} />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-200">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-sm"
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

      <div className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto text-center mt-10">
        Чтобы получить больше свяжитесь с нами!
      </div>
    </section>
  );
};

export default Portfolio;
