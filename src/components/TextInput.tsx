"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const TextInput: React.FC<{
  name: string;
  type: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  placeholder?: string;
  value: string | number;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
}> = ({ name, type, label, icon: Icon, placeholder, value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      layout
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon
            className={`h-5 w-5 transition-colors duration-200 ${
              isFocused ? "text-blue-600" : "text-slate-400"
            }`}
          />
        </div>

        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`
            w-full pl-10 pr-4 py-3
            bg-white/10 backdrop-blur-sm
            border border-white/20
            rounded-xl
            text-slate-700
            placeholder:text-slate-400
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500/50
            focus:border-blue-500/50
            focus:bg-white/20
            transition-all duration-300
            hover:bg-white/15
            ${value ? "bg-white/15" : ""}
          `}
        />

        <label
          htmlFor={name}
          className={`
            absolute left-10 transition-all duration-300 pointer-events-none
            ${
              isFocused || value
                ? "-top-2.5 text-xs text-blue-600 bg-white/90 px-2 rounded-full font-medium"
                : "top-3 text-sm text-slate-500 opacity-0"
            }
          `}
        >
          {label}
        </label>
      </div>
    </motion.div>
  );
};

export default TextInput;
