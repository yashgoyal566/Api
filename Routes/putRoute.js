const express = require("express");
const router = express.Router();
const {updateData} =require("../Services/updateData");

router.put("/:id",updateData);
module.exports=router;
