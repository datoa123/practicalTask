const mongoose = require('mongoose')

const categoryScheme = new mongoose.Schema({
        name: {
            type: String,
            required: [true, 'სახელი სავალდებულოა'],
            unique: true,
        },
        description: {
            type: String,
        },
    }
);

const Category = mongoose.model('Category', categoryScheme);

module.exports = Category;