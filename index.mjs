import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import bodyParser from "body-parser";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());
app.use(express.json());
app.use(morgan("dev"));
dotenv.config();

const PORT = process.env.PORT || 2024;
const caceAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
var localDb = [];

app.get("/todos", (req, res)=> {
    res.json(localDb);
});

app.get("/todos/:id", (req, res)=> {
    const lookId = req.params.id;
    const nePar = parseInt(lookId);
    const dbProp = localDb.find(p => {return p => p.id === nePar});
    res.json(dbProp);
});

app.post("/todos", (req, res)=> {
   var reqTodo = req.body.todo;
   var newTodo = {"Id": Date.now(), "Todo": reqTodo}
   localDb.push(newTodo);
   res.json(newTodo);
});

app.get("/", (req, res)=> {
    res.json({"App Name": "Cace AI & Todos", "Author": "John Caleb","Path": "todos"})
});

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

app.listen(PORT, () => console.log(`Live at port: ${PORT}`));