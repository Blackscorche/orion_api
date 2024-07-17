const PORT = 2024;
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json())
require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");
const req = require("express/lib/request");

const caceAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
app.listen(PORT, ()=> console.log(`cace is at port: ${PORT}`));

app.post("/cace", async (req, res) => {
    const model = caceAI.getGenerativeModel({ model: process.env.GEMINI_MODEL });
    const msg = model.startChat({
        history: req.body.history,
    });
    const message = req.body.message;

    const msgRes = await msg.sendMessage(message);
    const caceResponse = await msgRes.response;
    const toSend = caceResponse.text();
    res.send(toSend);
})


app.get("/cace", (req, res)=>{
    res.send("cace is here! LFG!")
})


