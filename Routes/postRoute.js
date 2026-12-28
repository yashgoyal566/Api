const express = require("express");
const router = express.Router();

const {createData} =require("../Services/createData");

router.post("/", async (req, res) => {
    try {
        if (typeof req.body === "undefined") {
        return res.status(400).json({
        success: false,
        message: "Request body would not be empty"
    });
        }
        const result = await createData(req.body);
        res.status(200).json({
        success: true,
        message: "Data created successfully",
        data: result
        });

    } catch (e) {
        res.status(500).json({
        success: false,
        message: e.message
        });

    }
});
module.exports = router;