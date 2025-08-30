import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ResourceCard from '../components/ResourceCard';
import FaqItem from '../components/FaqItem';
import { NAV_LINKS, RESOURCES, FAQS } from '../constants';

const ResourcesPage: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header navLinks={NAV_LINKS} />
            <main className="mt-20 flex-grow">
                <section id="resources" className="container mx-auto px-4 py-20">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-tfm-blue">แหล่งข้อมูลและคำถามที่พบบ่อย</h2>
                        <div className="inline-block w-24 border-b-4 border-tfm-orange mt-4"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {RESOURCES.map((resource, index) => <ResourceCard key={index} resource={resource} />)}
                    </div>
                    <div className="bg-white mt-16 max-w-4xl mx-auto">
                         <div className="space-y-4">
                            {FAQS.map((faq, index) => <FaqItem key={index} faq={faq} />)}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default ResourcesPage;