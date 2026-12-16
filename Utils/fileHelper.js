
const fs= require("fs/promised");
const path = require("path");
const dbPath = path.join(__dirname,"..Data/db.json");

const readData = async()=>{
  try{
    const data = await fs.readFile(dbPath,'utf-8');
    return JSON.parse(data);
  }
  catch(e){
    throw new Error("Unable to read Database:"+e.message);
  }
}

const writeData=async(data)=>{
  try{
    await fs.writeFile(dbPath,JSON.stringify(data,null,2),"utf-8");
    return true;
  }
  catch(e){
    throw new Error("Unable to Write Database:"+e.message);
  }
}

moduel.export={readData,writeData}


























