import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { NAV_LINKS, PRODUCTS } from '../constants';

const ProductsPage: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header navLinks={NAV_LINKS} />
            <main className="mt-20 flex-grow">
                 <section id="products" className="py-20">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-tfm-blue">ผลิตภัณฑ์ของเรา</h2>
                            <p className="text-lg text-gray-600 mt-2">ผู้นำด้านนวัตกรรมอาหารสัตว์น้ำและสัตว์บก</p>
                            <div className="inline-block w-24 border-b-4 border-tfm-orange mt-4"></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {PRODUCTS.map((product) => (
                                <div key={product.name} className="bg-white rounded-lg shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300">
                                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold text-tfm-blue mb-2">{product.name}</h3>
                                        <p className="text-gray-600">{product.description}</p>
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

export default ProductsPage;