import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { NAV_LINKS, KEY_CONTACTS } from '../constants';

const SupportPage: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header navLinks={NAV_LINKS} />
            <main className="mt-20 flex-grow">
                 <section id="support" className="bg-slate-50 py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-4xl font-bold text-tfm-blue">ติดต่อบุคคลที่เกี่ยวข้อง</h2>
                        <p className="mt-2 mb-8 text-lg text-gray-600 max-w-3xl mx-auto">ต้องการความช่วยเหลือเฉพาะด้าน? นี่คือรายชื่อผู้ติดต่อสำหรับหัวข้อต่างๆ</p>
                        <div className="inline-block w-24 border-b-4 border-tfm-orange mb-12"></div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {KEY_CONTACTS.map((contact) => (
                                <div key={contact.category} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 text-left flex flex-col">
                                    <div className="flex items-center mb-4">
                                        <i className={`${contact.icon} text-3xl text-tfm-orange w-10 text-center`}></i>
                                        <h3 className="text-xl font-bold text-tfm-blue ml-4">{contact.category}</h3>
                                    </div>
                                    <div className="border-t border-gray-200 pt-4 mb-4">
                                        <p className="font-semibold text-gray-700 mb-2">หัวข้อที่เกี่ยวข้อง:</p>
                                        <ul className="space-y-1 text-gray-600">
                                            {contact.topics.map(topic => (
                                                <li key={topic} className="flex items-start">
                                                    <i className="fas fa-check-circle text-tfm-success mt-1 mr-2"></i>
                                                    <span>{topic}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="mt-auto border-t border-gray-200 pt-4">
                                         <p className="font-semibold text-gray-800">{contact.name}</p>
                                         <a href={`mailto:${contact.email}`} className="text-tfm-blue hover:text-tfm-orange transition-colors duration-300 break-all">
                                            <i className="fas fa-envelope mr-2"></i>{contact.email}
                                        </a>
                                    </div>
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

export default SupportPage;