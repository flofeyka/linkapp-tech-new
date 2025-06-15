
import React, { useState } from 'react';
import { Mail, Send, MapPin } from 'lucide-react';
import GradientButton from '@/components/ui/gradient-button';
import ContactSelect from '@/components/ui/contact-select';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    contactMethod: '',
    phone: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Сообщение отправлено! Я свяжусь с вами в ближайшее время.');
    setFormData({ name: '', email: '', message: '', contactMethod: '', phone: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contacts = [
    {
      icon: Mail,
      title: 'Email',
      value: 'flofey@ya.ru',
      gradient: 'from-blue-500 via-purple-500 to-pink-500'
    },
    {
      icon: () => (
        <div className="text-white font-bold text-lg">TG</div>
      ),
      title: 'Telegram',
      value: '@flofeyka',
      gradient: 'from-cyan-500 via-blue-500 to-purple-500'
    },
    {
      icon: MapPin,
      title: 'Локация',
      value: 'Тюмень, Россия',
      gradient: 'from-green-500 via-emerald-500 to-blue-500'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-blue-400">
              Связаться со мной
            </span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Готов обсудить ваш проект! Свяжитесь со мной любым удобным способом, 
            и мы найдем лучшее решение для ваших задач.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-800 dark:text-gray-200">
              Контактная информация
            </h3>
            
            <div className="space-y-6">
              {contacts.map((contact, index) => (
                <div
                  key={index}
                  className="flex items-center p-6 rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${contact.gradient} flex items-center justify-center mr-6 shadow-lg`}>
                    {typeof contact.icon === 'function' ? (
                      <contact.icon />
                    ) : (
                      <contact.icon className="text-white" size={24} />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-lg">
                      {contact.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-base">
                      {contact.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-blue-50/80 to-purple-50/80 dark:from-blue-900/30 dark:to-purple-900/30 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50">
              <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
                Время ответа
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                Обычно отвечаю в течение 24 часов. Для срочных вопросов 
                лучше писать в Telegram.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-800 dark:text-gray-200">
              Отправить сообщение
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Имя *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  placeholder="Ваше имя"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="contactMethod" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Как с вами связаться? *
                </label>
                <ContactSelect 
                  value={formData.contactMethod}
                  onValueChange={(value) => setFormData({...formData, contactMethod: value})}
                />
              </div>

              {formData.contactMethod === 'phone' && (
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Номер телефона
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="+7 (999) 123-45-67"
                  />
                </div>
              )}
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Сообщение *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  placeholder="Опишите ваш проект или задачу..."
                ></textarea>
              </div>
              
              <GradientButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full flex items-center justify-center space-x-2"
              >
                <Send size={20} />
                <span>Отправить сообщение</span>
              </GradientButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
