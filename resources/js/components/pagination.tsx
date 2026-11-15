import { Link } from '@inertiajs/react';
import {PaginationLink} from "@/types/general";

interface PaginationProps {
    links: PaginationLink[];
}

export default function Pagination({ links}: PaginationProps) {
    return (
        <div className="flex items-center justify-between mt-2 mb-6 mx-auto">
            <div className="flex gap-1">
                {links.map((link, index) => (
                    <Link
                        key={index}
                        href={link.url ?? '#'}
                        preserveState
                        preserveScroll
                        className={`
                            px-3 py-2 border rounded text-sm
                            ${link.active
                            ? 'bg-black-600 text-white'
                            : 'bg-white text-gray-700'}
                            ${!link.url
                            ? 'opacity-50 pointer-events-none'
                            : 'hover:bg-gray-100'}
                        `}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ))}
            </div>
        </div>
    );
}
