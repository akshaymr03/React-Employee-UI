import React from 'react';

export default function InputField({ label, type = 'text', required, ...props }) {
  return (
    <div className="flex flex-col mb-4 w-full lg:w-1/5 md:w-1/3">
      <label className="text-sm text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring focus:border-blue-400"
        required={required}
        {...props}
      />
    </div>
  );
}