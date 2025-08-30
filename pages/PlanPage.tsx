import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TimelineItem from '../components/TimelineItem';
import { 
    THIRTY_DAY_PLAN, 
    SIXTY_DAY_PLAN, 
    NINETY_DAY_PLAN, 
    NAV_LINKS
} from '../constants';
import type { PlanData } from '../types';

const PlanDetailsView: React.FC<{ plan: PlanData; }> = ({ plan }) => (
    <div>
        <h3 className="text-3xl font-bold text-tfm-blue text-center">{plan.title}</h3>
        <p className="mt-2 mb-12 text-lg text-gray-600 text-center max-w-3xl mx-auto">{plan.description}</p>

        <div className="relative max-w-4xl mx-auto before:content-[''] before:absolute before:w-1 before:bg-tfm-orange/30 before:inset-y-0 before:left-5 md:before:left-1/2 md:before:-translate-x-[0.5px]">
            {plan.timeline.map((item, index) => (
                <TimelineItem key={index} item={item} side={index % 2 === 0 ? 'left' : 'right'} />
            ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mt-12 max-w-4xl mx-auto hover:shadow-xl transition-shadow duration-300 border-l-4 border-tfm-orange">
            <h4 className="text-2xl font-semibold text-tfm-blue mb-4">{plan.milestone.title}</h4>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
                {plan.milestone.goals.map((goal, index) => <li key={index}>{goal}</li>)}
            </ul>
        </div>
    </div>
);

const PlanPage: React.FC = () => {
    const [progress, setProgress] = useState(0);
    const [activePlan, setActivePlan] = useState<PlanData>(THIRTY_DAY_PLAN);

    const plans = [THIRTY_DAY_PLAN, SIXTY_DAY_PLAN, NINETY_DAY_PLAN];

    const handleScroll = useCallback(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        // Avoid division by zero if document is not scrollable
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        setProgress(Math.max(0, Math.min(100, scrollPercent)));
    }, []);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header navLinks={NAV_LINKS} />
            <main className="mt-20 flex-grow">
                <section id="plan" className="container mx-auto px-4 py-20">
                     <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-tfm-blue">แผนการเริ่มต้นงาน 90 วัน</h2>
                        <p className="text-lg text-gray-600 mt-2">เส้นทางการเรียนรู้และเติบโตของคุณที่ TFM</p>
                        <div className="inline-block w-24 border-b-4 border-tfm-orange mt-4"></div>
                     </div>
                     <div className="w-full bg-gray-200 rounded-full h-5 my-8 relative overflow-hidden shadow-inner">
                        <div className="bg-tfm-success h-5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}>
                           <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">{Math.round(progress)}% Complete</span>
                        </div>
                    </div>

                    <div className="flex justify-center border-b-2 border-gray-200 mb-12">
                         {plans.map(plan => (
                             <button
                                 key={plan.title}
                                 onClick={() => setActivePlan(plan)}
                                 className={`px-4 sm:px-6 py-3 font-bold text-base sm:text-lg focus:outline-none transition-all duration-300 -mb-[2px] ${
                                     activePlan.title === plan.title
                                         ? 'border-b-4 border-tfm-orange text-tfm-blue'
                                         : 'text-gray-500 hover:text-tfm-blue border-b-4 border-transparent'
                                 }`}
                             >
                                 {plan.title.split(':')[0]}
                             </button>
                         ))}
                    </div>

                    <PlanDetailsView plan={activePlan} />
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default PlanPage;