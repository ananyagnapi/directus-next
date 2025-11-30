// pages/blog/index.js or app/blog/page.js
import { directus } from '@/app/lib/directus';
import { readItems } from '@directus/sdk';
import Link from 'next/link';

export default async function Whatweprovide() {
    const items = await directus.request(readItems('whatweprovide'));
    
    return (
        <section className="py-16 bg-slate-800">

            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-yellow-500 mb-12">
                    What we Provide
                </h2>
                
                <div className="px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {items.map((item) => (
                        <div key={item.id} className="h-90 bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                            <div className="mb-4">
                                <img 
                                    src={`https://directus.gnapitech.org/assets/${item.pic}`} 
                                    alt={item.title}
                                    className="object-contain rounded-lg"
                                    
                                />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">
                                {item.title}
                            </h3>
                            <p className="text-gray-800 text-md leading-relaxed"
                               dangerouslySetInnerHTML={{ __html: item.des }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
