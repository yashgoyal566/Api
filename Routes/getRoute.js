const express = require("express");
const router = express.Router();
const {getAllData}  = require("../Services/getAllData");

router.get("/", async(req, res) => {
    try {
        const data = await getAllData();
        if(data.length===0){
            return res.status(200).json({
                success:true,
                message:"No Data Found. Create Data First"
            })
        }
        res.status(200).json({
            success: true,
            count: data.length,
            data
        });
    } catch (e) {
        res.status(500).json({
            success: false,
            message: e.message
        });

    }
});
module.exports = router;