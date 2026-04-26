const mongoose = require('mongoose')

mongoose.connection.on('connected', () => {
    console.log('Mongoose connected')
})

mongoose.connection.on('error', (err) => {
    console.error('Mongoose connection error', err.message)
})

mongoose.connection.on('disconnected', () => {
    console.warn('Mongoose disconnected')
})

async function connectToDatabase() {
    try{
        await mongoose.connect('mongodb://localhost:27017/shopDB')
        console.log('✅ ბაზასთან კავშირი დამყარებულია')
    }catch(error){
        console.error('❌ კავშირის შეცდომა:', error.message)
        process.exit(1);
    }
}

module.exports = connectToDatabase;