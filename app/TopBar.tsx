'use client'

const navigation = [
    { name: 'Servicii', href: '#services' },
    { name: 'Despre noi', href: '#about' },
    { name: 'Portofoliu', href: '#portfolio' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
]

export default function TopBar() {
    return (
        <nav className="fixed top-0 left-0 w-full bg-gray-900 bg-opacity-90 backdrop-blur-md shadow-md z-50">
            <div className="max-w-8xl mx-auto px-6 sm:px-6 lg:px-6">
                <div className="flex items-center justify-between h-14">
                    <a href="#" className="-m-1.5 p-1.5 ml-[40px] hover:scale-105 transition-transform flex items-center">
                        <span className="inline text-white font-[1000] text-4xl" style={{ fontFamily: 'Futura PT Heavy, sans-serif' }}>Lead</span>
                        <span className="inline text-cyan-400 font-[1000] text-4xl" style={{ fontFamily: 'Futura PT Heavy, sans-serif' }}>wise</span>
                    </a>
                    <div className="flex-1"></div>
                    <div className="md:block">
                        <div className="flex items-baseline space-x-4 mr-[180px]">
                            {navigation.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="text-gray-300 hover:text-white hover:scale-105 transition-transform px-3 py-2 rounded-md text-sm font-medium"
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