const {readData,writeData}=require("../Utils/fileHelper");
const {createDataObject} = require("../Modules/dataModule");

const createData = async(req,res)=>{
    try{
        if(typeof req.body === "undefined"){
            return res.status(400).json({
                success:false,
                message:"Request should not be empty"
            })

        }
        const db = await readData();
        const newData = createDataObject(req.body);
        
        db.data.push(newData);
        await writeData(db);
        res.status(200).json({
            success:true,
            message:"Data created Succeesfully",
            data:newData
        });
    }
    catch(e){
        res.status(500).json({ success: false, message: e.message });
    }
}
module.exports={createData};
