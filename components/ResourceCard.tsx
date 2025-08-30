import React from 'react';
import type { Resource } from '../types';

interface ResourceCardProps {
    resource: Resource;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col border-b-4 border-tfm-blue">
            <div className="flex items-center mb-4">
                <i className={`${resource.icon} text-3xl text-tfm-orange w-10 text-center`}></i>
                <h3 className="text-xl font-bold text-tfm-blue ml-3">{resource.title}</h3>
            </div>
            <p className="text-gray-600 mb-4 flex-grow">{resource.description}</p>
            <a 
                href={resource.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-auto block bg-tfm-orange text-white text-center font-bold py-2 px-4 rounded-md hover:bg-orange-600 transition-colors duration-300"
            >
                {resource.linkText}
            </a>
        </div>
    );
};

export default ResourceCard;
