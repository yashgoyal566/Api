const {readData,writeData}=require("../Utils/fileHelper");
const updateData=async(req,res)=>{
    try{
       if(typeof req.body ==="undefined"){
            return res.status(400).json({
                success:false,
                message:"Request body would not be empty"
            });
        } 
        const db = await readData();
        const exist = db.data.find((item)=>item.id === req.params.id);
         if (!exist) {
            return res.status(404).json({
                success: false,
                message: "Data not found"
            });
        }
        exist.data = req.body;
        exist.updatedAt = new Date().toISOString();
        await writeData(db);
        res.status(200).json({
            success: true,
            message: "Data updated successfully",
            data: exist
        });

    }
    catch(e){
res.status(500).json({ success: false, message: e.message });
    }
    
}
module.exports={updateData};