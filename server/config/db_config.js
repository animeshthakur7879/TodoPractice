const {mongoose} = require("mongoose")

const connectDB = async() => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`Connected to DB : ${conn.connection.name}`.bgYellow)
    } catch (error) {
        console.log(`DB connection Failed : ${error.message}`.bgRed)
    }
}

module.exports = connectDB