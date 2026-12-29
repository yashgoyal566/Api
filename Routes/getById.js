const express = require("express");
const { getByIdService } = require("../Services/getByIdService");
const router= express.Router();

router.get("/:id",getByIdService);
module.exports=router;























