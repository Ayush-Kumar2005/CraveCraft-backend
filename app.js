const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/",(req,res)=>{
    console.log("Home route");
    res.send("Home route");
})

app.listen(PORT , ()=>{
    console.log(`Server is listening on port ${PORT}...`);
})