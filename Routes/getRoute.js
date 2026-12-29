const express = require("express");
const router = express.Router();
const{getAllData}=require("../Services/getAllData");

router.get("/",getAllData);
module.exports = router;
