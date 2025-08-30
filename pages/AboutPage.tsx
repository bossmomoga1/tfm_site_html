import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { NAV_LINKS, ABOUT_TFM, CORE_VALUES } from '../constants';

const AboutPage: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header navLinks={NAV_LINKS} />
            <main className="mt-20 flex-grow">
                 <section id="about" className="py-20 bg-slate-50">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-tfm-blue">เกี่ยวกับ Thai Union Feedmill</h2>
                            <p className="text-lg text-gray-600 mt-2">ประวัติบริษัท, วิสัยทัศน์ และพันธกิจของเรา</p>
                            <div className="inline-block w-24 border-b-4 border-tfm-orange mt-4"></div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-tfm-blue mb-2">ประวัติของเรา</h3>
                                    <p className="text-gray-700">{ABOUT_TFM.history}</p>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-tfm-blue mb-2">วิสัยทัศน์ (Vision)</h3>
                                    <p className="text-gray-700 italic">"{ABOUT_TFM.vision}"</p>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-tfm-blue mb-2">พันธกิจ (Mission)</h3>
                                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                                        {ABOUT_TFM.mission.map((item, index) => <li key={index}>{item}</li>)}
                                    </ul>
                                </div>
                            </div>
                            <div>
                                <img src="https://www.thaiunionfeedmill.com/storage/updates/press-releases/2021/09/20210916-120013-1.jpg" alt="TFM Team" className="rounded-lg shadow-2xl w-full h-auto object-cover"/>
                            </div>
                        </div>
                        
                        <div className="mt-16">
                            <h3 className="text-3xl font-bold text-tfm-blue text-center mb-10">ค่านิยมหลัก 6 ประการ (Our Core Values)</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
                                {CORE_VALUES.map((value) => (
                                    <div key={value.title} className="flex flex-col items-center">
                                        <div className="flex items-center justify-center h-20 w-20 mx-auto rounded-full bg-tfm-orange text-white text-3xl mb-4 shadow-md">
                                            <i className={value.icon}></i>
                                        </div>
                                        <h4 className="text-lg font-bold text-tfm-blue">{value.title}</h4>
                                        <p className="text-gray-600 text-sm">{value.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default AboutPage;