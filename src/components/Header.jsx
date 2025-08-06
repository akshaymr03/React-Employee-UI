/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { FaPlus } from 'react-icons/fa';

export default function Header() {
  return (
    <div className="bg-gray-100 p-4 border-b text-sm">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-gray-600 cursor-pointer">
            <span>Employee Master</span>
          </div>
          <div className="flex items-center gap-1 text-blue-600 font-semibold cursor-pointer border-b-2 border-blue-600 pb-1">
            <span>Employee Creation</span>
          </div>
          <div className="text-gray-600 cursor-pointer hover:text-blue-600">
            <FaPlus />
          </div>
        </div>
        <a href="#" className="ml-auto text-blue-600">← Back</a>
      </div>
    </div>
  );
}
