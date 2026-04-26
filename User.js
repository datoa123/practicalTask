const mongoose = require('mongoose')

const userScheme = new mongoose.Schema({
        firstName: {
            type: String,
            required: [true, 'სახელი სავალდებულოა'],
            trim: true,
            minLength: [2, 'სახელიში მინიმუმ 2 სიმბოლო უნდა იყოს']
        },
        lastName: {
            type: String,
            required: [true, 'გვარი სავალდებულოა'],
            maxLength: [50, 'გვარიში მაქსიმუმ 50 სიმბოლო უნდა იყოს']
        },
        email: {
            type: String,
            required: [true, 'ელ-ფოსტა სავალდებულოა'],
            unique: true,
            lowercase: true,
        },
        age: {
            type: Number,
            min: [18, 'ასაკი უნდა იყოს მინიმუმ 18 წელი'],
        },
        role: {
            type: String,
            enum: ['customer', 'admin', 'moderator'],
            default: 'customer',
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true
    }
);

const User = mongoose.model('User', userScheme);

module.exports = User;