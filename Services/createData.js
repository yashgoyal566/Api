
const {readData,writeData}=require("../Utils/fileHelper");
const {createDataObject} = require("../Modules/dataModule");

const createData=async(payload)=>{
    const db=await readData();
    const newData = createDataObject(payload);

    db.data.push(newData);
    await writeData(db);
    return newData;
}
module.exports ={createData}