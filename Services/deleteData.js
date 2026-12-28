const {readData,writeData}=require("../Utils/fileHelper");


const deleteData=async(id)=>{
    const db=await readData();
    const index = db.data.findIndex(item=> item.id===id);
    if(index===-1){
        return null;
    }
    const deletedData = db.data.splice(index,1)[0];
    await writeData(db);
    return deletedData;
}
module.exports={deleteData};