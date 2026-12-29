const express = require("express");
const router = express.Router();

const {createData} =require("../Services/createData");

router.post("/",createData);
module.exports=router;

