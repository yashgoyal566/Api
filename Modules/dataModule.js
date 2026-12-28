const { randomUUID } = require("crypto");
const createDataObject = (payload)=>{
    const now = new Date().toISOString();
    return {
        id:randomUUID(),
        data:payload,
        createdAt:now,
        updatedAt:now
    };
}
module.exports ={
    createDataObject
};

