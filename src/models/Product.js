import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Product = sequelize.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    originalPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        field: 'original_price'
    },
    image: {
        type: DataTypes.STRING(500),
        allowNull: true
    },
    source: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    category: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    rating: {
        type: DataTypes.DECIMAL(3, 2),
        allowNull: true
    },
    reviews: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    features: {
        type: DataTypes.JSON,
        allowNull: true
    },
    url: {
        type: DataTypes.STRING(500),
        allowNull: true
    }
}, {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    tableName: 'products'
});

export default Product;
