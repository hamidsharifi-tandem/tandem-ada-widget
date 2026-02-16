import React, { ReactNode, useState, useId } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface MenuSectionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ title, icon, children }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const contentId = useId();

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="border-b border-gray-200">
      <button
        className="flex items-center justify-between w-full p-5 text-left hover:bg-gray-50/80 transition-colors group"
        onClick={toggleExpand}
        aria-expanded={isExpanded}
        aria-controls={contentId}
      >
        <div className="flex items-center gap-2.5">
          <span className="text-[#003a5d] transition-transform group-hover:scale-110">{icon}</span>
          <span className="font-medium text-gray-800">{title}</span>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
        )}
      </button>

      {isExpanded && (
        <div id={contentId} className="px-5 pb-5 space-y-4" role="region">
          {children}
        </div>
      )}
    </div>
  );
};
