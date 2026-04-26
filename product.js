const mongoose = require('mongoose')

const reviewSchema = new mongoose.Scheme({
    user: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true
    }
})

const productScheme = new mongoose.Schema({
        title: {
            type: String,
            required: [true, 'პროდუქტი არის სავალდებულო'],
        },
        price: {
            type: Number,
            required: [true, 'ფასი სავალდებულოა'],
            min: 0
        },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'კატეგორია სავალდებულოა']
    },
    tags: [String],

    reviews: [reviewSchema],
    }
);

const Product = mongoose.model('Product', productScheme);

module.exports = Product;