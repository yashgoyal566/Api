const express = require("express");
const router = express.Router();
const {deleteData} =require("../Services/deleteData");

router.delete("/:id",async(req,res)=>{
    try{
        const result = await deleteData(req.params.id);
        if(!result){
            return res.status(404).json({
                success:false,
                message:"Data not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"Data Deleted Successfully",
            data:result,

        })

    }
    catch(e){
        res.status(500).json({
            success:false,
            message:e.message
        })  
      }
})
module.exports = router;
