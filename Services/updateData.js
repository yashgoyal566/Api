const {readData,writeData}=require("../Utils/fileHelper");


const updateData=async(id,payload)=>{
    const db = await readData();
    const exist = db.data.find(item=>
        item.id===id,
    );
    if(!exist){
        return null;
    }
    exist.data=payload;
    exist.updatedAt = new Date().toISOString();
    await writeData(db);
    return exist;
}
module.exports={updateData};
