
import React from 'react';

interface RoleInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  icon: React.ReactNode;
}

const RoleInput: React.FC<RoleInputProps> = ({ id, label, value, onChange, placeholder, icon }) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-semibold text-gray-700">
        {icon}
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={5}
        className="bg-gray-50 border border-gray-300 rounded-md p-3 text-gray-800 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 placeholder-gray-400 resize-none"
      />
    </div>
  );
};

export default RoleInput;
