import sequelize from './config/database.js';
import { Product } from './models/index.js';

const seedProducts = [
    {
        title: "Nike Air Max 270",
        price: 12999,
        originalPrice: 15999,
        rating: 4.5,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
        source: "Amazon",
        features: ["Breathable Mesh", "Air Max Unit", "Rubber Sole"],
        category: "Footwear",
        description: "Premium running shoes with Air Max technology for maximum comfort.",
        url: "https://www.amazon.in/s?k=Nike+Air+Max+270"
    },
    {
        title: "Nike Air Max 270",
        price: 13499,
        originalPrice: 15999,
        rating: 4.3,
        reviews: 85,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
        source: "Flipkart",
        features: ["Breathable Mesh", "Air Max Unit", "Rubber Sole"],
        category: "Footwear",
        description: "Premium running shoes with Air Max technology for maximum comfort.",
        url: "https://www.flipkart.com/search?q=Nike+Air+Max+270"
    },
    {
        title: "Samsung Galaxy S24 Ultra",
        price: 129999,
        originalPrice: 134999,
        rating: 4.8,
        reviews: 1240,
        image: "https://images.unsplash.com/photo-1610945265078-3858426d6915?w=500&q=80",
        source: "Amazon",
        features: ["200MP Camera", "S-Pen", "AI Features"],
        category: "Electronics",
        description: "Flagship smartphone with S-Pen and advanced AI features.",
        url: "https://www.amazon.in/s?k=Samsung+Galaxy+S24+Ultra"
    },
    {
        title: "Samsung Galaxy S24 Ultra",
        price: 128500,
        originalPrice: 134999,
        rating: 4.7,
        reviews: 980,
        image: "https://images.unsplash.com/photo-1610945265078-3858426d6915?w=500&q=80",
        source: "Flipkart",
        features: ["200MP Camera", "S-Pen", "AI Features"],
        category: "Electronics",
        description: "Flagship smartphone with S-Pen and advanced AI features.",
        url: "https://www.flipkart.com/search?q=Samsung+Galaxy+S24+Ultra"
    },
    {
        title: "Levi's 511 Slim Fit Jeans",
        price: 2499,
        originalPrice: 3999,
        rating: 4.4,
        reviews: 523,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80",
        source: "Myntra",
        features: ["Slim Fit", "Stretch Denim", "Classic 5-Pocket"],
        category: "Fashion",
        description: "Classic slim fit jeans with comfortable stretch denim.",
        url: "https://www.myntra.com/jeans"
    },
    {
        title: "Apple iPhone 15 Pro Max",
        price: 159900,
        originalPrice: 164900,
        rating: 4.9,
        reviews: 2145,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80",
        source: "Amazon",
        features: ["A17 Pro Chip", "Titanium Design", "48MP Camera"],
        category: "Electronics",
        description: "Latest iPhone with titanium design and powerful A17 Pro chip.",
        url: "https://www.amazon.in/s?k=iPhone+15+Pro+Max"
    },
    {
        title: "Sony WH-1000XM5 Headphones",
        price: 29990,
        originalPrice: 33990,
        rating: 4.7,
        reviews: 856,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80",
        source: "Amazon",
        features: ["Active Noise Cancellation", "30hr Battery", "Premium Sound"],
        category: "Electronics",
        description: "Industry-leading noise cancellation wireless headphones.",
        url: "https://www.amazon.in/s?k=Sony+WH-1000XM5"
    },
    {
        title: "Baby Stroller",
        price: 8999,
        originalPrice: 12999,
        rating: 4.6,
        reviews: 342,
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&q=80",
        source: "FirstCry",
        features: ["Foldable", "Safety Harness", "Sun Canopy"],
        category: "Baby Care",
        description: "Comfortable and safe stroller for your little one.",
        url: "https://www.firstcry.com/strollers"
    }
];

const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seeding...');
        
        // Connect to database
        await sequelize.authenticate();
        console.log('✅ Database connected');
        
        // Sync database (create tables)
        await sequelize.sync({ force: true }); // WARNING: This drops all tables
        console.log('✅ Database tables created');
        
        // Insert products
        await Product.bulkCreate(seedProducts);
        console.log(`✅ ${seedProducts.length} products seeded successfully`);
        
        console.log('🎉 Database seeding completed!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
