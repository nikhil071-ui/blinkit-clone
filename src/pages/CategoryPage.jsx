import { useParams } from 'react-router-dom';
import { products } from '../data/mockData';
import ProductCard from '../components/ProductCard';

const CategoryPage = () => {
    const { categoryId } = useParams();

    // In a real app, we would fetch category details by ID
    // For now, we'll just filter products (mock logic)
    // Converting categoryId to number since params are strings
    const categoryProducts = products.filter(p => p.categoryId === Number(categoryId));

    return (
        <div className="max-w-[1280px] mx-auto pt-6 px-4 md:px-6 lg:px-8 min-h-screen">
            <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-2">Category Results</h1>
                <p className="text-gray-500">Showing all products for this category</p>
            </div>

            {categoryProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {categoryProducts.map(product => (
                        <div key={product.id} className="h-full">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                    <p className="text-lg">No products found in this category yet.</p>
                </div>
            )}
        </div>
    );
};

export default CategoryPage;
