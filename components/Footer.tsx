import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-tfm-blue text-gray-300 py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Thai Union Feedmill</h3>
                        <p className="text-gray-400">สนับสนุนการเดินทางสู่ความสำเร็จของคุณที่ TFM</p>
                        <div className="flex justify-center md:justify-start space-x-4 mt-4">
                            <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-tfm-orange transition-colors"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-tfm-orange transition-colors"><i className="fab fa-twitter"></i></a>
                            <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-tfm-orange transition-colors"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">ลิงก์ด่วน</h3>
                        <ul className="space-y-2">
                            <li><a href="index.html" className="hover:text-tfm-orange transition-colors">หน้าแรก</a></li>
                            <li><a href="index.html#about" className="hover:text-tfm-orange transition-colors">เกี่ยวกับ TFM</a></li>
                            <li><a href="plan.html" className="hover:text-tfm-orange transition-colors">แผน 90 วัน</a></li>
                            <li><a href="products.html" className="hover:text-tfm-orange transition-colors">ผลิตภัณฑ์</a></li>
                             <li><a href="benefits.html" className="hover:text-tfm-orange transition-colors">สวัสดิการ</a></li>
                            <li><a href="index.html#support" className="hover:text-tfm-orange transition-colors">ติดต่อเรา</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">ติดต่อ</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li><i className="fas fa-map-marker-alt mr-2"></i>สำนักงานใหญ่ (มหาชัย): 89/1 หมู่ 2 ต.กาหลง อ.เมือง จ.สมุทรสาคร</li>
                             <li><i className="fas fa-phone-alt mr-2"></i>โทร: 03-4417-222</li>
                            <li><i className="fas fa-envelope mr-2"></i>อีเมล: hr@tfm.co.th</li>
                        </ul>
                    </div>
                </div>
                <div className="text-center text-gray-500 pt-8 mt-8 border-t border-gray-700">
                    <p>&copy; 2024 Thai Union Feedmill PCL. สงวนลิขสิทธิ์</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;