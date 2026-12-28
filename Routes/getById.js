const express = require("express");
const { getByIdService } = require("../Services/getByIdService");
const router= express.Router();


router.get("/:id",async(req,res)=>{
    try{
        const getIdData = await getByIdService(req.params.id, req.body);
        if(!getIdData){
            return res.status(404).json({
                success:false,
                message:"Data not Found"
            });
        }
          res.status(200).json({
            success: true,
            message: "Data fetched Successfully",
            data: getIdData
        });

    }

    catch(e){
        res.status(500).json({
            success:false,
            message:e.message
        });
    }
})
module.exports=router



























