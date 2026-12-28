const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;

const getRoute=require("./Routes/getRoute")
const postRoute=require("./Routes/postRoute");
const deleteRoute=require("./Routes/deleteRoute");
const patchRoute=require("./Routes/patchRoute");
const putRoute=require("./Routes/putRoute");
const getById = require("./Routes/getById");

app.use(cors());
app.use(express.json({ strict: false }));

app.use("/", getRoute);
app.use("/", postRoute);
app.use("/", deleteRoute);
app.use("/", patchRoute);
app.use("/", putRoute);
app.use("/", getById);



app.get("/home", (req, res) => {
    res.send(`<h1>Hello</h1>`
    )
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});
app.listen(PORT, () => {
    console.log(`Server running at port :${PORT}`);
});

