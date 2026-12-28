const { readData } = require("../Utils/fileHelper");

const getByIdService = async (id) => {
    const db = await readData();
    const existData = db.data.find(item => item.id === id);
// console.log(existData);
    if (!existData) {
        return null;
    }
    return existData;
};

module.exports = { getByIdService };
