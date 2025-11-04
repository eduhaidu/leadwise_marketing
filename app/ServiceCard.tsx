'use client'

export default function ServiceCard({title, description}: {title: string, description: Array<string>}) {
    return (
<div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <div className="p-4 bg-white rounded-lg md:p-8 dark:bg-gray-800">
            <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">{title}</h2>
            {/* List */}
            <ul role="list" className="space-y-4 text-gray-500 dark:text-gray-400">
                {description.map((desc, index) => (
                    <li className="flex space-x-3" key={index}>
                        {/* Icon */}
                        <svg className="flex-shrink-0 w-5 h-5 text-blue-600 dark:text-blue-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                        <span className="text-base font-normal leading-tight">{desc}</span>
                    </li>
                ))}
            </ul>
        </div>
</div>

    )
}