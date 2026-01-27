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
<div className="w-full bg-[#1e3a5f] border border-gray-700/50 rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 md:p-8 hover:scale-[1.03] duration-300">
            {/* Icon container */}
            <div className="mb-6 w-16 h-16 bg-[#2c4f7c] rounded-xl flex items-center justify-center">
                {icon === "ArrowTrendingUpIcon" && <ArrowTrendingUpIcon className="w-8 h-8 text-cyan-400" />}
                {icon === "CursorArrowRaysIcon" && <CursorArrowRaysIcon className="w-8 h-8 text-cyan-400" />}
                {icon === "MegaphoneIcon" && <MegaphoneIcon className="w-8 h-8 text-cyan-400" />}
                {icon === "ChartBarIcon" && <ChartBarIcon className="w-8 h-8 text-cyan-400" />}
                {icon === "GlobeAltIcon" && <GlobeAltIcon className="w-8 h-8 text-cyan-400" />}
                {icon === "BoltIcon" && <BoltIcon className="w-8 h-8 text-cyan-400" />}
            </div>
            
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-white">{title}</h2>
            
            {/* Description */}
            <p className="text-gray-400 text-base leading-relaxed">
                {description}
            </p>
</div>

    )
}