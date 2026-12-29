const {readData,writeData}=require("../Utils/fileHelper");

const getAllData = async(req,res)=>{
    try{

        if (req.body) {
            return res.status(400).json({
                success: false,
                message: "request body is not allowed"
            });
         }
        const db=await readData();
       const data = db.data;
       if(data.length===0){
        return res.status(200).json({
            success:true,
            message:"Create data . No Data Found",
            data:[]
        });
       }
       res.status(200).json({
        success:true,
        count:data.length,
        data
       });


    }
     catch (e) {
        res.status(500).json({
            success: false,
            message: e.message
        });
    }
}

module.exports={getAllData}