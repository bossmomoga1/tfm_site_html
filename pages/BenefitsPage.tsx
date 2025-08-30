import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { NAV_LINKS, BENEFITS } from '../constants';

const BenefitsPage: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header navLinks={NAV_LINKS} />
            <main className="mt-20 flex-grow">
                <section id="benefits" className="bg-slate-50 py-20">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-tfm-blue">สิทธิประโยชน์และสวัสดิการ</h2>
                            <p className="text-lg text-gray-600 mt-2">เราใส่ใจในคุณภาพชีวิตของพนักงานของเรา</p>
                            <div className="inline-block w-24 border-b-4 border-tfm-orange mt-4"></div>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
                            {BENEFITS.map((benefit) => (
                                <div key={benefit.title} className="bg-white p-6 rounded-lg text-center flex flex-col items-center justify-center shadow hover:shadow-xl transition-shadow duration-300">
                                    <i className={`${benefit.icon} text-4xl text-tfm-orange mb-3`}></i>
                                    <h4 className="font-semibold text-tfm-blue">{benefit.title}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default BenefitsPage;