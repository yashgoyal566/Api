const { readData, writeData } = require("../Utils/fileHelper");

const deleteData = async (req, res) => {
    try {
        const db = await readData();
        const index = db.data.findIndex((item) => item.id === req.params.id);

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: "Data not found"
            });
        }

        const deletedData = db.data.splice(index, 1)[0];
        await writeData(db);

        res.status(200).json({
            success: true,
            message: "Data deleted successfully",
            data: deletedData
        });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
};

module.exports = { deleteData };
