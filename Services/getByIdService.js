const { readData } = require("../Utils/fileHelper");
const getByIdService =async(req,res)=>{
    try{

        if (req.body) {
            return res.status(400).json({
                success: false,
                message: "request body is not allowed"
            });
         }
        const db = await readData();
        const existData = db.data.find(item => item.id===req.params.id);
        if(!existData){
            return res.status(404).json({
                success:false,
                message: "Data not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Data fetched Successfully",
            data: existData
        });

    }
     catch(e){
        res.status(500).json({
            success:false,
            message:e.message
        });
    }

}
module.exports = {getByIdService};



