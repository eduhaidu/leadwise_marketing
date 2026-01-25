'use client'

export default function ServiceCard({title, description}: {title: string, description: Array<string>}) {
    return (
<div className="w-full bg-[#1e3a5f] border border-gray-700/50 rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 md:p-8">
            {/* Icon container */}
            <div className="mb-6 w-16 h-16 bg-[#2c4f7c] rounded-xl flex items-center justify-center">
                <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
            </div>
            
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-white">{title}</h2>
            
            {/* Description */}
            <p className="text-gray-400 text-base leading-relaxed">
                {description.join(' ')}
            </p>
</div>

    )
}