const app = require('./app');
const { connectDB } = require("./data/connection");

const PORT = 3000;

async function start() {
    try {
        await connectDB();
        console.log("Połączono z BD");
        app.listen(PORT, () => {
            console.log("Server running");
        });
    } catch (error) {
        console.log("Nie udało się połączyć z BD:" + error);
        process.exit(1);
    }
    
}

start();
