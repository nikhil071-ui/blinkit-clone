import ProductCard from './ProductCard';
import { products } from '../data/mockData';
import { Link } from 'react-router-dom';

const ProductSection = ({ title, categoryId }) => {
    // Filter products for this specific category
    // If no categoryId provided, show all (or random mix)
    const filteredProducts = categoryId
        ? products.filter(p => p.categoryId === Number(categoryId))
        : products.slice(0, 8);

    if (filteredProducts.length === 0) return null;

    return (
        <div className="py-4 px-4 md:px-8">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">{title}</h2>
                {categoryId && (
                    <Link to={`/category/${categoryId}`} className="text-blinkit-green font-semibold text-sm hover:text-green-700 transition-colors">
                        see all
                    </Link>
                )}
            </div>

            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 snap-x">
                {filteredProducts.map((product, index) => (
                    <div
                        key={product.id}
                        className="snap-start h-full animate-in fade-in zoom-in-95 duration-500 fill-mode-backwards"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductSection;
