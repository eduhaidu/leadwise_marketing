'use client'

import { useState, useEffect } from 'react'

const navigation = [
    { name: 'Servicii', href: '#services' },
    { name: 'Despre noi', href: '#about' },
    { name: 'Portofoliu', href: '#portfolio' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
]

export default function TopBar() {
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            // Change background after scrolling 100px
            setIsScrolled(window.scrollY > 100)
        }

        // Add scroll event listener
        window.addEventListener('scroll', handleScroll)

        // Cleanup
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
            isScrolled 
                ? 'bg-white shadow-md' 
                : 'bg-transparent'
        }`}>
            <div className="max-w-8xl mx-auto px-6 sm:px-6 lg:px-6">
                <div className="flex items-center justify-between h-14">
                    <a href="#" className="-m-1.5 p-1.5 ml-[40px] hover:scale-105 transition-transform flex items-center">
                        <span className={`inline font-[1000] text-4xl transition-colors ${isScrolled ? 'text-gray-900' : 'text-white'}`} style={{ fontFamily: 'Futura PT Heavy, sans-serif' }}>Lead</span>
                        <span className="inline text-cyan-400 font-[1000] text-4xl" style={{ fontFamily: 'Futura PT Heavy, sans-serif' }}>wise</span>
                    </a>
                    <div className="flex-1"></div>
                    <div className="md:block">
                        <div className="flex items-baseline space-x-4 mr-[180px]">
                            {navigation.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className={`hover:scale-105 transition-all duration-300 px-3 py-2 rounded-md text-sm font-medium ${
                                        isScrolled 
                                            ? 'text-gray-700 hover:text-gray-900' 
                                            : 'text-gray-200 hover:text-white'
                                    }`}
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 flex justify-end mr-[40px]">
                        <button type="button" className="text-white bg-gradient-to-r from-blue-500 to-cyan-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-full text-sm px-4 py-2.5 text-center leading-5">Începe Acum</button>
                    </div>
                </div>
            </div>
        </nav>
    )
}