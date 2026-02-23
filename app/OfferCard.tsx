'use client'

import { ArrowRightIcon } from '@heroicons/react/24/outline'

const variantStyles = {
    standard: {
        badge: 'bg-cyan-400',
        price: 'text-cyan-400',
        button: 'bg-cyan-400 hover:bg-cyan-500'
    },
    economy: {
        badge: 'bg-blue-600',
        price: 'text-blue-600',
        button: 'bg-blue-600 hover:bg-blue-700'
    },
    executive: {
        badge: 'bg-orange-500',
        price: 'text-orange-500',
        button: 'bg-orange-500 hover:bg-orange-600'
    }
}

export default function OfferCard({
    title, 
    price, 
    description, 
    variant = 'standard'
}: {
    title: string, 
    price: number, 
    description: Array<string>,
    variant?: 'standard' | 'economy' | 'executive'
}) {
    const styles = variantStyles[variant]
    
    return (
        <div className="relative w-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 flex flex-col">
            {/* Badge */}
            <div className={`absolute top-4 left-4 ${styles.badge} text-white px-4 py-1 rounded-full text-xs font-bold uppercase`}>
                {title}
            </div>
            
            {/* Icon/Illustration area - placeholder for now */}
            <div className="mt-12 mb-6 h-32 flex items-center justify-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full"></div>
            </div>
            
            {/* Price */}
            <div className="text-center mb-2">
                <span className={`text-5xl font-bold ${styles.price}`}>$ {price.toFixed(2)}</span>
            </div>
            <p className="text-center text-gray-400 text-sm mb-6">Monthly Package</p>
            
            {/* Divider */}
            <hr className="border-gray-200 mb-6" />
            
            {/* Features List */}
            <ul className="space-y-3 mb-8 flex-grow text-center">
                {description.map((desc, index) => (
                    <li key={index} className="text-gray-600 text-sm">
                        {desc}
                    </li>
                ))}
            </ul>
            
            {/* Button */}
            <button className={`w-full ${styles.button} text-white font-semibold py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors duration-300`}>
                Choose Plan
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <ArrowRightIcon className={`w-5 h-5 ${styles.price.replace('text-', 'text-')}`} />
                </div>
            </button>
        </div>
    )
}