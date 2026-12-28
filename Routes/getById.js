const express = require("express");
const { getByIdService } = require("../Services/getByIdService");
const router= express.Router();
// const 


router.get("/:id",async(req,res)=>{
    try{
        const getIdData = await getByIdService(req.params.id, req.body);
        if(!getIdData){
            return res.status(404).json({
                success:false,
                messge:"Data not Found"
            });
        }
          res.status(200).json({
            success: true,
            message: "Data updated successfully",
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



























// const express = require("express");
// const router = express.Router();
// const { getByIdService } = require("../Services/getByIdService");

// router.get("/:id", async (req, res) => {
//     try {
//         const result = await getByIdService(req.params.id);

//         if (!result) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Data not found"
//             });
//         }

//         res.status(200).json({
//             success: true,
//             data: result
//         });
//     } catch (e) {
//         res.status(500).json({
//             success: false,
//             message: e.message
//         });
//     }
// });

// module.exports = router;