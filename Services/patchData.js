const {readData,writeData}=require("../Utils/fileHelper");
const patchData = async (id, payload) => {
    const db = await readData();

    const existData = db.data.find(item => item.id === id);

    if (!existData) {
        return null;
    }

    if (
        typeof existData.data !== "object" ||
        existData.data === null ||
        Array.isArray(existData.data) ||
        typeof payload !== "object" ||
        payload === null ||
        Array.isArray(payload)
    ) {
        throw new Error("PATCH requires existing data and payload to be JSON objects");
    }
    existData.data = {
        ...existData.data,
        ...payload
    };
     existData.updatedAt = new Date().toISOString();
    await writeData(db);
    return existData;
};
module.exports={patchData};