const express = require("express")
const mongoConnect = require('./src/config/mongoDB.js')
const cors = require('cors')
const route  = require("./src/routes/route.js")
const app = express()
const PORT = 3000
mongoConnect()

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}));

app.use(express.json());

app.use("/api", route);

app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${3000}/`)
})