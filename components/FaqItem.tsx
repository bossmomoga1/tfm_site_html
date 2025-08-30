import React, { useState } from 'react';
import type { Faq } from '../types';

interface FaqItemProps {
    faq: Faq;
}

const FaqItem: React.FC<FaqItemProps> = ({ faq }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-200">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left py-4 px-2 hover:bg-gray-50 focus:outline-none"
                aria-expanded={isOpen}
            >
                <span className="font-semibold text-lg text-tfm-blue">{faq.question}</span>
                <span className="text-xl text-tfm-orange">
                    <i className={`fas fa-chevron-down transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
            >
                <div className="p-4 bg-gray-50 text-gray-700">
                    <p>{faq.answer}</p>
                </div>
            </div>
        </div>
    );
};

export default FaqItem;