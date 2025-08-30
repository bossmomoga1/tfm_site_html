import React from 'react';
import type { TimelineItem as TimelineItemType } from '../types';

interface TimelineItemProps {
    item: TimelineItemType;
    side: 'left' | 'right';
}

const TimelineItem: React.FC<TimelineItemProps> = ({ item, side }) => {
    const isRight = side === 'right';

    return (
        <div className={`relative flex items-center mb-8 w-full ${isRight ? 'md:flex-row-reverse' : ''}`}>
            
            {/* Spacer for desktop layout */}
            <div className="hidden md:block w-5/12"></div>

            {/* Dot on the timeline bar */}
            <div className="absolute md:relative left-5 md:left-auto z-10 flex items-center justify-center w-10 h-10 bg-tfm-orange rounded-full text-white font-bold shadow-lg transform -translate-x-1/2 md:translate-x-0">
                <span className="text-sm">{item.period.replace('สัปดาห์ที่ ', '')}</span>
            </div>

            {/* Content Card */}
            <div className="w-full md:w-5/12 pl-12 md:px-6">
                <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-tfm-blue hover:shadow-2xl transition-shadow duration-300">
                    <p className="mb-2 text-sm font-medium text-tfm-orange">{item.period}</p>
                    <h3 className="mb-3 font-bold text-tfm-blue text-xl">{item.title}</h3>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        {item.tasks.map((task, index) => <li key={index}>{task}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    );
};


export default TimelineItem;
