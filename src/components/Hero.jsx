import { banners } from '../data/mockData';

const Hero = () => {
    return (
        <div className="pt-6 pb-2 overflow-hidden">
            <div className="flex flex-nowrap gap-4 overflow-x-auto no-scrollbar px-4 snap-x scroll-pl-4">
                {banners.map((banner) => (
                    <div key={banner.id} className="min-w-[90vw] md:min-w-0 md:w-full snap-center flex-shrink-0">
                        <img
                            src={banner.image}
                            alt="Banner"
                            className="w-full h-auto max-h-[220px] md:max-h-[280px] object-cover rounded-[20px] cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Hero;
