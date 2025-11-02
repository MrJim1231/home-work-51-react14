import React from "react";
import { FaRegStickyNote } from "react-icons/fa"; // ✅ Імпорт іконки

interface CardProps {
  title: string;
  content: string;
}

const Card: React.FC<CardProps> = ({ title, content }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-1">
      <h3 className="text-lg font-bold text-blue-600 mb-2 flex items-center gap-2">
        <FaRegStickyNote className="text-blue-500" /> {title}
      </h3>
      <p className="text-gray-700">{content}</p>
    </div>
  );
};

export default Card;
