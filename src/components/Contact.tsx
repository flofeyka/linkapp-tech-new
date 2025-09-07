import React, { useState } from "react";
import { Mail, MessageSquare, Phone, MapPin } from "lucide-react";
import GradientButton from "@/components/ui/gradient-button";
import ContactSelect from "@/components/ui/contact-select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    contactMethod: "",
    phone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Форма отправлена:", formData);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "danilbashirov0@gmail.com",
      href: "mailto:danilbashirov0@gmail.com",
    },
    {
      icon: MessageSquare,
      label: "Telegram",
      value: "@flofeyka",
      href: "https://t.me/flofeyka",
    },
    {
      icon: MapPin,
      label: "Локация",
      value: "Тюмень, Россия",
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
              Связаться с нами
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Готовы обсудить ваш проект и воплотить идеи в жизнь
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Контактная информация */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
              Контактная информация
            </h3>

            {contacts.map((contact, index) => {
              const IconComponent = contact.icon;
              return (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">
                      {contact.label}
                    </p>
                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <p className="text-gray-600 dark:text-gray-400">
                        {contact.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Форма обратной связи */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
              Написать сообщение
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label
                  htmlFor="name"
                  className="text-gray-700 dark:text-gray-300"
                >
                  Имя *
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                  placeholder="Ваше имя"
                />
              </div>

              <div>
                <Label
                  htmlFor="email"
                  className="text-gray-700 dark:text-gray-300"
                >
                  Email *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <Label
                  htmlFor="contactMethod"
                  className="text-gray-700 dark:text-gray-300"
                >
                  Предпочтительный способ связи *
                </Label>
                <div className="mt-2">
                  <ContactSelect
                    value={formData.contactMethod}
                    onValueChange={(value) =>
                      setFormData({ ...formData, contactMethod: value })
                    }
                  />
                </div>
              </div>

              {formData.contactMethod === "phone" && (
                <div>
                  <Label
                    htmlFor="phone"
                    className="text-gray-700 dark:text-gray-300"
                  >
                    Номер телефона
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                    placeholder="+7 (999) 123-45-67"
                  />
                </div>
              )}

              <div>
                <Label
                  htmlFor="message"
                  className="text-gray-700 dark:text-gray-300"
                >
                  Сообщение *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 resize-none"
                  placeholder="Расскажите о вашем проекте..."
                />
              </div>

              <GradientButton
                variant="primary"
                size="lg"
                type="submit"
                className="w-full"
              >
                Отправить сообщение
              </GradientButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
