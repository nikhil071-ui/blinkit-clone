import { categories } from '../data/mockData';
import { Link } from 'react-router-dom';

const CategorySection = () => {
    return (
        <div className="py-6 px-2 md:px-4">
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 gap-3 md:gap-4 lg:gap-6">
                {categories.map((cat, index) => (
                    <Link
                        to={`/category/${cat.id}`}
                        key={cat.id}
                        className="cursor-pointer group flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-backwards"
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <div className="bg-[#EBF1FF] rounded-[18px] w-full aspect-square mb-2.5 overflow-hidden relative shadow-sm transition-all duration-300 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] group-hover:-translate-y-1">
                            <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <p className="text-center text-[11px] md:text-xs font-semibold text-gray-700 leading-tight px-1 group-hover:text-black transition-colors">
                            {cat.name}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CategorySection;
