import React, { useState } from 'react';
import type { NavLink } from '../types';

interface HeaderProps {
    navLinks: NavLink[];
}

const Header: React.FC<HeaderProps> = ({ navLinks }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState<string | null>(null);

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        const isHomePage = window.location.pathname.endsWith('/') || window.location.pathname.endsWith('index.html');
        const isAnchorLink = href.includes('#');

        if (isHomePage && isAnchorLink) {
            const targetId = href.split('#')[1];
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                e.preventDefault();
                const offset = 80; // height of the fixed header
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = targetElement.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
        
        // Close mobile menu upon any link click
        setIsMenuOpen(false);
        setMobileSubMenuOpen(null);
    };
    
    const toggleMobileMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        if (isMenuOpen) {
            setMobileSubMenuOpen(null); // Reset submenu when closing main menu
        }
    }
    
    const handleMobileSubMenuToggle = (label: string) => {
        setMobileSubMenuOpen(prev => (prev === label ? null : label));
    }

    return (
        <header className="bg-white text-tfm-blue p-4 fixed w-full top-0 z-50 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">
                <a href="index.html" className="h-12">
                    <img 
                        src="https://www.thaiunion.com/storage/uploads/logo/tu-logo-2023-blue.svg" 
                        alt="TFM Logo" 
                        className="h-full"
                    />
                </a>
                <nav className="hidden md:flex items-center space-x-8 font-semibold">
                    {navLinks.map(link => (
                        <div 
                            key={link.label}
                            className="relative"
                            onMouseEnter={() => link.subMenu && setOpenDropdown(link.label)}
                            onMouseLeave={() => link.subMenu && setOpenDropdown(null)}
                        >
                            <a 
                                href={link.href} 
                                onClick={(e) => handleLinkClick(e, link.href)}
                                className="flex items-center space-x-2 cursor-pointer hover:text-tfm-orange transition-colors duration-300 pb-1 border-b-2 border-transparent hover:border-tfm-orange"
                            >
                                <span>{link.label}</span>
                                {link.subMenu && <i className={`fas fa-chevron-down text-xs transition-transform duration-300 ${openDropdown === link.label ? 'rotate-180' : ''}`}></i>}
                            </a>

                            {link.subMenu && openDropdown === link.label && (
                                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-60 bg-white rounded-lg shadow-2xl py-2 z-50 border border-gray-100 animate-fade-in-down">
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-4 h-2 overflow-hidden">
                                        <div className="w-4 h-4 bg-white transform rotate-45 origin-bottom-left border-t border-l border-gray-100"></div>
                                    </div>
                                    <ul>
                                        {link.subMenu.map(subLink => (
                                            <li key={subLink.label}>
                                                <a 
                                                    href={subLink.href} 
                                                    onClick={(e) => handleLinkClick(e, subLink.href)}
                                                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-tfm-orange hover:text-white transition-colors duration-200"
                                                >
                                                    {subLink.label}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>
                <div className="md:hidden">
                    <button onClick={toggleMobileMenu} className="focus:outline-none text-tfm-blue">
                        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
                    </button>
                </div>
            </div>
            {/* Mobile Menu */}
            <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-200 max-h-[calc(100vh-70px)] overflow-y-auto`}>
                <nav className="flex flex-col items-center p-4">
                     {navLinks.map(link => (
                        <div key={link.label} className="w-full text-center border-b border-gray-100 last:border-b-0">
                            {link.subMenu ? (
                                <>
                                    <button
                                        onClick={() => handleMobileSubMenuToggle(link.label)}
                                        className="w-full flex justify-between items-center hover:text-tfm-orange transition-colors duration-300 text-lg font-semibold py-3 px-4"
                                    >
                                        <span>{link.label}</span>
                                        <i className={`fas fa-chevron-down text-sm transition-transform duration-300 ${mobileSubMenuOpen === link.label ? 'rotate-180' : ''}`}></i>
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${mobileSubMenuOpen === link.label ? 'max-h-96' : 'max-h-0'}`}>
                                        <div className="bg-slate-50 py-2 flex flex-col items-center space-y-2">
                                            {link.subMenu.map(subLink => (
                                                <a
                                                    key={subLink.label}
                                                    href={subLink.href}
                                                    onClick={(e) => handleLinkClick(e, subLink.href)}
                                                    className="hover:text-tfm-orange transition-colors duration-300 text-base font-medium py-1"
                                                >
                                                    {subLink.label}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <a
                                    href={link.href}
                                    onClick={(e) => handleLinkClick(e, link.href)}
                                    className="block w-full hover:text-tfm-orange transition-colors duration-300 text-lg font-semibold py-3 px-4"
                                >
                                    {link.label}
                                </a>
                            )}
                        </div>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Header;