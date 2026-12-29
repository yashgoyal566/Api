const { readData, writeData } = require("../Utils/fileHelper");

const patchData = async (req, res) => {
    try {
        const db = await readData();
        const existData = db.data.find((item) => item.id === req.params.id);

        if (!existData) {
            return res.status(404).json({
                success: false,
                message: "Data not found"
            });
        }

        const payload = req.body;
        if (
            typeof existData.data !== "object" ||
            existData.data === null ||
            Array.isArray(existData.data) ||
            typeof payload !== "object" ||
            payload === null ||
            Array.isArray(payload)
        ) {
            return res.status(400).json({
                success: false,
                message: "PATCH requires existing data and payload to be JSON objects"
            });
        }

        existData.data = {
            ...existData.data,
            ...payload
        };
        existData.updatedAt = new Date().toISOString();

        await writeData(db);

        res.status(200).json({
            success: true,
            message: "Data updated successfully",
            data: existData
        });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
};

module.exports = { patchData };