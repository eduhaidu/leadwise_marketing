'use client'

export default function OfferCard({title, price, description}: {title: string, price: number, description: Array<string>}) {
    return (
<div className="w-full bg-gray-800 border border-gray-700 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
        <div className="p-4 bg-gray-800 rounded-lg md:p-8">
            <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-white">{title}</h2>
            <p className="mb-5 text-lg font-semibold text-lime-400">€{price.toFixed(2)}</p>
            {/* List */}
            <ul role="list" className="space-y-4 text-gray-300">
                {description.map((desc, index) => (
                    <li className="flex space-x-3" key={index}>
                        {/* Icon */}
                        <svg className="flex-shrink-0 w-5 h-5 text-lime-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                        <span className="text-base font-normal leading-tight">{desc}</span>
                    </li>
                ))}
            </ul>
        </div>
</div>

    )
}