import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { NAV_LINKS, QUALITY_STANDARDS } from '../constants';

const QualityPage: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header navLinks={NAV_LINKS} />
            <main className="mt-20 flex-grow">
                 <section id="quality" className="bg-tfm-blue text-white py-20">
                     <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold">ความมุ่งมั่นด้านคุณภาพ</h2>
                            <p className="text-lg text-gray-300 mt-2">รับรองด้วยมาตรฐานระดับสากล</p>
                            <div className="inline-block w-24 border-b-4 border-tfm-orange mt-4"></div>
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
                            {QUALITY_STANDARDS.map((standard) => (
                                <div key={standard.name} className="text-center">
                                    <img src={standard.logoUrl} alt={standard.name} className="h-20 md:h-24 mx-auto bg-white p-2 rounded-md"/>
                                    <p className="mt-2 font-semibold">{standard.name}</p>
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

export default QualityPage;