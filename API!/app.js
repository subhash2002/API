const express  = require('express');
const app = express();
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, 'config', 'config.env') });
const connectdatabase = require('./config/connectdatabase');

const products=require("./routes/product")
const order=require("./routes/order");


connectdatabase()

app.use(express.json())

app.use('/api/v1',products);
app.use('/api/v1',order)

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port  ${process.env.PORT} in ${process.env.NODE_ENV} mode`);
});




// const https = require('https');
// const fs = require('fs');

// const server = https.createServer({
//   key: fs.readFileSync('key.pem'),
//   cert: fs.readFileSync('cert.pem')
// }, app);

// server.listen(8000, () => {
//   console.log("HTTPS Server running...");
// });
