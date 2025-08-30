import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { NAV_LINKS, GALLERY_LINKS, ABOUT_TFM, CORE_VALUES, KEY_CONTACTS } from './constants';
import { GalleryLink } from './types';

const GalleryCard: React.FC<{ item: GalleryLink }> = ({ item }) => (
    <a href={item.href} className="group block rounded-lg shadow-lg hover:shadow-2xl bg-white text-center p-8 transition-all duration-300 transform hover:-translate-y-2 border-b-4 border-tfm-orange">
        <div className="flex items-center justify-center h-24 w-24 mx-auto rounded-full bg-tfm-blue text-white text-5xl mb-6 group-hover:bg-tfm-orange transition-colors duration-300">
            <i className={item.icon}></i>
        </div>
        <h3 className="text-2xl font-bold text-tfm-blue mb-2">{item.label}</h3>
        <p className="text-gray-600">{item.description}</p>
        <span className="mt-6 inline-block text-tfm-orange font-semibold group-hover:underline">
            ดูเพิ่มเติม <i className="fas fa-arrow-right ml-1 transition-transform duration-300 group-hover:translate-x-1"></i>
        </span>
    </a>
);


const App: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            <Header navLinks={NAV_LINKS} />

            <main className="mt-20 flex-grow">
                {/* Hero Section */}
                <section className="relative h-[50vh] flex items-center justify-center text-white bg-tfm-blue">
                    <div 
                        className="absolute inset-0 bg-cover bg-center opacity-30" 
                        style={{ backgroundImage: "url('https://www.thaiunion.com/storage/uploads/editor/images/sustainability_innovation_11zon.webp')" }}
                    ></div>
                     <div className="absolute inset-0 bg-tfm-blue opacity-60"></div>
                    <div className="relative z-10 text-center px-4">
                         <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">ยินดีต้อนรับสู่ครอบครัว TFM</h1>
                         <p className="mt-4 text-3xl md:text-5xl font-semibold text-tfm-orange">เราดีใจที่คุณมาเป็นส่วนหนึ่งของเรา</p>
                         <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
                            คู่มือในการเริ่มต้นการเดินทางของคุณกับเรา ให้คุณเข้าถึงข้อมูลที่จำเป็นและเติบโตไปพร้อมกับเรา
                        </p>
                    </div>
                </section>
                
                 {/* About Section */}
                 <section id="about" className="py-20 bg-white">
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
                                <img src="https://www.thaiunionfeedmill.com/wp-content/uploads/2021/08/about-thai-union-feedmill.jpg" alt="TFM Innovation" className="rounded-lg shadow-2xl w-full h-auto object-cover"/>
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

                {/* Gallery Menu Section */}
                <section className="container mx-auto px-4 py-20">
                     <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-tfm-blue">สำรวจข้อมูลสำหรับพนักงานใหม่</h2>
                        <p className="text-lg text-gray-600 mt-2">เลือกหัวข้อที่คุณสนใจเพื่อเริ่มต้นการเดินทางของคุณ</p>
                         <div className="inline-block w-24 border-b-4 border-tfm-orange mt-4"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {GALLERY_LINKS.map(link => (
                           <GalleryCard key={link.label} item={link} />
                        ))}
                    </div>
                </section>

                {/* Support/Contact Section */}
                <section id="support" className="bg-slate-100 py-20">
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

export default App;