const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
require("dotenv").config();

const PORT = process.env.PORT || 2024;
const { GoogleGenerativeAI } = require("@google/generative-ai");

const caceAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

app.listen(PORT, () => console.log(`cace is at port: ${PORT}`));

app.post("/cace", async (req, res) => {
    try {
        const model = caceAI.getGenerativeModel({ model: process.env.GEMINI_MODEL });
        const msg = model.startChat({
            history: req.body.history,
            
        });
        const message = req.body.message;

        const msgRes = await msg.sendMessageStream(message);

        // Set headers for streaming
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Transfer-Encoding', 'chunked');

        for await (const chunk of msgRes.stream) {
            const chunkText = chunk.text();
            res.write(chunkText); // Use res.write to send chunks
        }

        res.end(); // End the response when the stream is finished
    } catch (error) {
        console.error("Error in /cace route:", error);
        if (!res.headersSent) {
            res.status(500).send("An error occurred");
        }
    }
});

app.get("/cace", (req, res) => {
    res.send("cace is here! LFG!");
});
