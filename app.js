const connectToDatabase = require('./db')
const User = require('./User')

async function main() {
    await connectToDatabase();

    const newUser = new User({
        firstName: "A",
        lastName: "Doe",
        email: "invalid-email",
        age: 15,
        role: "superadmin"
    });
    try {
        await newUser.save();
        console.log('მომხმარებელი შეინახა');
    } catch (error) {
        console.error('🔴 ვალიდაციის შეცდომა:\n', error.message);

        if (error.errors) {
            console.log('დეტალური შეცდომები:');
            Object.entries(error.errors).forEach(([field, err]) => {
                console.log(`${field}: ${err.message}`);
            });
        }
    }

    process.exit(0);
}

main();
