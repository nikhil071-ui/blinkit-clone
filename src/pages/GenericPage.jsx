import { Link } from 'react-router-dom';

const GenericPage = ({ title, content }) => {
    return (
        <div className="max-w-[1280px] mx-auto pt-8 px-4 md:px-6 lg:px-8 min-h-screen">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 max-w-4xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6">{title}</h1>
                <div className="prose prose-lg text-gray-500 mb-8">
                    <p>{content || "This is a placeholder page for demonstration purposes. In a real application, this would contain specific functionality and data."}</p>
                </div>
                <Link to="/" className="inline-flex items-center justify-center px-6 py-3 font-bold text-white transition-all duration-200 bg-blinkit-green rounded-xl hover:bg-blinkit-darkgreen focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blinkit-green shadow-lg shadow-green-900/20">
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default GenericPage;
