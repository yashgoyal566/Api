const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(express.urlencoded({extended:true}));


const path=require("path");
app.get("/",(req,res)=>{
   
    res.send("<h1>Welcome to  Home Page</h1>");
})
app.listen(PORT, () => { console.log(`Server is running successfully at ${PORT}`);
});
