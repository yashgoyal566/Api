const express = require("express");
const router = express.Router();
const {deleteData} =require("../Services/deleteData");

router.delete("/:id",deleteData);
module.exports=router;