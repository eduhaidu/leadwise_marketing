'use client'

import { ArrowTrendingUpIcon,
    CursorArrowRaysIcon,
    MegaphoneIcon,
    ChartBarIcon,
    GlobeAltIcon,
    BoltIcon
 } from "@heroicons/react/24/outline"

export default function ServiceCard({title, description, icon}: {title: string, description: string, icon: string}) {
    return (
<div className="group w-full bg-gradient-to-br from-[#0d47a1] via-[#1976d2] to-[#42a5f5] rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 hover:bg-white hover:bg-none border-2 border-transparent hover:border-gray-100">
            {/* Icon container */}
            <div className="mb-6 w-16 h-16 bg-white/10 group-hover:bg-blue-50 rounded-xl flex items-center justify-center transition-colors duration-300">
                {icon === "ArrowTrendingUpIcon" && <ArrowTrendingUpIcon className="w-8 h-8 text-white group-hover:text-blue-600 transition-colors duration-300" />}
                {icon === "CursorArrowRaysIcon" && <CursorArrowRaysIcon className="w-8 h-8 text-white group-hover:text-blue-600 transition-colors duration-300" />}
                {icon === "MegaphoneIcon" && <MegaphoneIcon className="w-8 h-8 text-white group-hover:text-blue-600 transition-colors duration-300" />}
                {icon === "ChartBarIcon" && <ChartBarIcon className="w-8 h-8 text-white group-hover:text-blue-600 transition-colors duration-300" />}
                {icon === "GlobeAltIcon" && <GlobeAltIcon className="w-8 h-8 text-white group-hover:text-blue-600 transition-colors duration-300" />}
                {icon === "BoltIcon" && <BoltIcon className="w-8 h-8 text-white group-hover:text-blue-600 transition-colors duration-300" />}
            </div>
            
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-white group-hover:text-gray-900 transition-colors duration-300">{title}</h2>
            
            {/* Description */}
            <p className="text-white/90 group-hover:text-gray-700 text-base leading-relaxed transition-colors duration-300">
                {description}
            </p>
</div>

    )
}