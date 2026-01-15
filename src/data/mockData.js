import heroBanner from '../assets/hero_banner_modern.png';
import catVeg from '../assets/cat_veg.png';

export const categories = [
    { id: 1, name: 'Vegetables & Fruits', image: catVeg },
    { id: 2, name: 'Dairy & Breakfast', image: 'https://placehold.co/100x100?text=Dairy' },
    { id: 3, name: 'Munchies', image: 'https://placehold.co/100x100?text=Munchies' },
    { id: 4, name: 'Cold Drinks & Juices', image: 'https://placehold.co/100x100?text=Drinks' },
    { id: 5, name: 'Instant & Frozen Food', image: 'https://placehold.co/100x100?text=Frozen' },
    { id: 6, name: 'Tea, Coffee & Health Drinks', image: 'https://placehold.co/100x100?text=Tea' },
    { id: 7, name: 'Bakery & Biscuits', image: 'https://placehold.co/100x100?text=Bakery' },
    { id: 8, name: 'Atta, Rice & Dal', image: 'https://placehold.co/100x100?text=Atta' },
    { id: 9, name: 'Dal, Pulses & Others', image: 'https://placehold.co/100x100?text=Dal' },
    { id: 10, name: 'Oil & Ghee', image: 'https://placehold.co/100x100?text=Oil' },
    { id: 11, name: 'Masala & Spices', image: 'https://placehold.co/100x100?text=Spices' },
    { id: 12, name: 'Dry Fruits & Cereals', image: 'https://placehold.co/100x100?text=Dry+Fruits' },
    { id: 13, name: 'Chicken, Meat & Fish', image: 'https://placehold.co/100x100?text=Meat' },
    { id: 14, name: 'Organic & Healthy Living', image: 'https://placehold.co/100x100?text=Organic' },
    { id: 15, name: 'Baby Care', image: 'https://placehold.co/100x100?text=Baby' },
    { id: 16, name: 'Pharma & Wellness', image: 'https://placehold.co/100x100?text=Pharma' },
    { id: 17, name: 'Cleaning Essentials', image: 'https://placehold.co/100x100?text=Cleaning' },
    { id: 18, name: 'Home & Office', image: 'https://placehold.co/100x100?text=Home' },
    { id: 19, name: 'Personal Care', image: 'https://placehold.co/100x100?text=Personal' },
    { id: 20, name: 'Pet Care', image: 'https://placehold.co/100x100?text=Pet' },
];

export const banners = [
    {
        id: 1,
        image: heroBanner,
    },
];

// Helper to generate 1000 products
const generateProducts = () => {
    const initialProducts = [
        {
            id: 1,
            name: 'Amul Taaza Toned Fresh Milk',
            weight: '500 ml',
            price: 27,
            discountPrice: 27,
            image: 'https://placehold.co/200x200?text=Milk',
            time: '8 MINS',
            categoryId: 2,
        },
        {
            id: 2,
            name: 'Hybrid Tomato',
            weight: '500 g',
            price: 39,
            discountPrice: 29,
            image: 'https://placehold.co/200x200?text=Tomato',
            time: '8 MINS',
            categoryId: 1,
        },
        {
            id: 3,
            name: 'Lays India\'s Magic Masala Chips',
            weight: '50 g',
            price: 20,
            discountPrice: 20,
            image: 'https://placehold.co/200x200?text=Lays',
            time: '8 MINS',
            categoryId: 3,
        },
        {
            id: 4,
            name: 'Coca-Cola Soft Drink',
            weight: '750 ml',
            price: 45,
            discountPrice: 40,
            image: 'https://placehold.co/200x200?text=Coke',
            time: '9 MINS',
            categoryId: 4,
        },
        {
            id: 5,
            name: 'Farmley Premium California Almonds',
            weight: '250 g',
            price: 349,
            discountPrice: 249,
            image: 'https://placehold.co/200x200?text=Almonds',
            time: '8 MINS',
            categoryId: 12,
        },
        { id: 6, name: 'McCain French Fries', weight: '420g', price: 125, discountPrice: 110, image: 'https://placehold.co/200x200?text=Fries', time: '12 MINS', categoryId: 5 },
        { id: 7, name: 'Red Label Tea', weight: '500g', price: 280, discountPrice: 250, image: 'https://placehold.co/200x200?text=Tea', time: '15 MINS', categoryId: 6 },
        { id: 8, name: 'Britannia Good Day', weight: '200g', price: 30, discountPrice: 25, image: 'https://placehold.co/200x200?text=Biscuits', time: '10 MINS', categoryId: 7 },
        { id: 9, name: 'Aashirvaad Atta', weight: '5kg', price: 250, discountPrice: 220, image: 'https://placehold.co/200x200?text=Atta', time: '20 MINS', categoryId: 8 },
        { id: 10, name: 'Toor Dal', weight: '1kg', price: 140, discountPrice: 130, image: 'https://placehold.co/200x200?text=Dal', time: '18 MINS', categoryId: 9 },
        { id: 11, name: 'Fortune Sun Lite Oil', weight: '1L', price: 160, discountPrice: 150, image: 'https://placehold.co/200x200?text=Oil', time: '15 MINS', categoryId: 10 },
        { id: 12, name: 'Everest Turmeric Powder', weight: '100g', price: 42, discountPrice: 38, image: 'https://placehold.co/200x200?text=Spices', time: '10 MINS', categoryId: 11 },
        { id: 13, name: 'Chicken Breast (Boneless)', weight: '500g', price: 280, discountPrice: 260, image: 'https://placehold.co/200x200?text=Chicken', time: '30 MINS', categoryId: 13 },
        { id: 14, name: 'Organic Honey', weight: '250g', price: 199, discountPrice: 180, image: 'https://placehold.co/200x200?text=Honey', time: '12 MINS', categoryId: 14 },
        { id: 15, name: 'Pampers Diapers (S)', weight: 'Pack of 20', price: 399, discountPrice: 350, image: 'https://placehold.co/200x200?text=Diapers', time: '15 MINS', categoryId: 15 },
        { id: 16, name: 'Crocin Pain Relief', weight: 'Strip of 10', price: 50, discountPrice: 50, image: 'https://placehold.co/200x200?text=Meds', time: '10 MINS', categoryId: 16 },
        { id: 17, name: 'Lizol Floor Cleaner', weight: '1L', price: 190, discountPrice: 175, image: 'https://placehold.co/200x200?text=Cleaner', time: '20 MINS', categoryId: 17 },
        { id: 18, name: 'Notebook A4', weight: '1 pc', price: 60, discountPrice: 55, image: 'https://placehold.co/200x200?text=Notebook', time: '15 MINS', categoryId: 18 },
        { id: 19, name: 'Nivea Body Lotion', weight: '200ml', price: 299, discountPrice: 249, image: 'https://placehold.co/200x200?text=Lotion', time: '12 MINS', categoryId: 19 },
        { id: 20, name: 'Pedigree Dog Food', weight: '1.2kg', price: 350, discountPrice: 310, image: 'https://placehold.co/200x200?text=DogFood', time: '25 MINS', categoryId: 20 },
        { id: 21, name: 'Banana Robusta', weight: '500g', price: 40, discountPrice: 35, image: 'https://placehold.co/200x200?text=Banana', time: '8 MINS', categoryId: 1 },
        { id: 22, name: 'Amul Butter', weight: '100g', price: 56, discountPrice: 54, image: 'https://placehold.co/200x200?text=Butter', time: '10 MINS', categoryId: 2 },
        { id: 23, name: 'Kurkure Masala Munch', weight: '90g', price: 20, discountPrice: 20, image: 'https://placehold.co/200x200?text=Kurkure', time: '10 MINS', categoryId: 3 },
        { id: 24, name: 'Tropicana Orange Juice', weight: '1L', price: 110, discountPrice: 95, image: 'https://placehold.co/200x200?text=Juice', time: '15 MINS', categoryId: 4 },
    ];

    const brands = ['Amul', 'Nestle', 'Britannia', 'Haldirams', 'Tata', 'Coca-Cola', 'Pepsi', 'Lays', 'Cadbury', 'Dabur', 'Himalaya', 'Pampers', 'Surf Excel', 'Aashirvaad', 'Fortune', 'Sunfeast', 'Maggi', 'Kissan', 'Kelloggs', 'Parle'];
    const types = ['Classic', 'Premium', 'Gold', 'Masala', 'Spicy', 'Creamy', 'Fresh', 'Organic', 'Healthy', 'Rich', 'Tasty', 'Crunchy', 'Soft', 'Whole', 'Natural'];
    const items = ['Chips', 'Biscuits', 'Chocolate', 'Juice', 'Milk', 'Tea', 'Coffee', 'Rice', 'Dal', 'Oil', 'Soap', 'Shampoo', 'Noodles', 'Ketchup', 'Butter', 'Cheese', 'Bread', 'Cookies', 'Cake', 'Yogurt'];

    const moreProducts = [];
    for (let i = 25; i <= 1000; i++) {
        const brand = brands[Math.floor(Math.random() * brands.length)];
        const type = types[Math.floor(Math.random() * types.length)];
        const item = items[Math.floor(Math.random() * items.length)];
        const catId = Math.floor(Math.random() * 20) + 1;
        const price = Math.floor(Math.random() * 500) + 20;

        moreProducts.push({
            id: i,
            name: `${brand} ${type} ${item}`,
            weight: `${Math.floor(Math.random() * 900) + 100}g`,
            price: price,
            discountPrice: Math.floor(price * 0.9),
            // Standardizing image style for 'AI' look (clean text on colored bg)
            image: `https://placehold.co/200x200/f8f9fa/10b981?text=${brand}+${item}`,
            time: `${Math.floor(Math.random() * 15) + 8} MINS`,
            categoryId: catId
        });
    }

    return [...initialProducts, ...moreProducts];
};

export const coupons = [
    { code: 'BLINKIT20', type: 'PERCENTAGE', value: 20, maxDiscount: 100, minOrder: 200, description: '20% OFF up to ₹100' },
    { code: 'WELCOME50', type: 'FLAT', value: 50, minOrder: 99, description: 'Flat ₹50 OFF on first order' },
    { code: 'FREEDEL', type: 'DELIVERY', value: 25, minOrder: 149, description: 'Free Delivery on orders above ₹149' },
    { code: 'SUMMER', type: 'PERCENTAGE', value: 10, maxDiscount: 50, minOrder: 0, description: 'Get 10% instant discount' }
];

export const products = generateProducts();
