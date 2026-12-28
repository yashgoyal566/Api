const express = require("express");
const router = express.Router();


const {updateData} =require("../Services/updateData");

router.put("/:id",async(req,res)=>{
    try{
        if(typeof req.body ==="undefined"){
            return res.status(400).json({
                success:false,
                message:"Request body would not be empty"
            });
        }
        const result = await updateData(req.params.id,req.body);
        if(!result){
            return res.status(404).json({
                success:false,
                message:"Data not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"Data Updated Successfully",
            data:result
        });
    }
    catch(e)
    {
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
})

module.exports = router;