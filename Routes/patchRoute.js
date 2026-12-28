const express = require("express");
const router = express.Router();

const {patchData}  = require("../Services/patchData");

router.patch("/:id", async (req, res) => {
    try {
        const updatedData = await patchData(req.params.id, req.body);
        console.log(req.params);
        if (!updatedData) {
            return res.status(404).json({
                success: false,
                message: "Data not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Data updated successfully",
            data: updatedData
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
module.exports = router;