
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ContactSelectProps {
  value: string;
  onValueChange: (value: string) => void;
}

const ContactSelect = ({ value, onValueChange }: ContactSelectProps) => {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
        <SelectValue placeholder="Выберите способ связи" />
      </SelectTrigger>
      <SelectContent className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50">
        <SelectItem value="email" className="hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100">
          📧 Email
        </SelectItem>
        <SelectItem value="telegram" className="hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100">
          💬 Telegram
        </SelectItem>
        <SelectItem value="phone" className="hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100">
          📞 Телефон
        </SelectItem>
      </SelectContent>
    </Select>
  );
};

export default ContactSelect;
