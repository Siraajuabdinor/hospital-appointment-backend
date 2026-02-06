require('dotenv').config();
const app = require('./app');

const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

const start = async () => {
    await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

start();