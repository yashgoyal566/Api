const express = require("express");
const router = express.Router();

const {patchData}  = require("../Services/patchData");

router.patch("/:id", patchData);
module.exports=router;