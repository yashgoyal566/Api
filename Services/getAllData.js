const {readData,writeData}=require("../Utils/fileHelper");




const getAllData = async()=>{
    const db=await readData();
    return db.data;
}

module.exports={getAllData}