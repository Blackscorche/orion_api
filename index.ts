import express, { Express, NextFunction, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import bodyParser from "body-parser";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app: Express = express();
app.use(cors());
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());
app.use(express.json());
app.use(morgan("dev"));
dotenv.config();

const PORT : number = 2024;
const caceAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');

app.get("/", (req: Request, res: Response)=> {
    res.json({
        "name": "Cace AI API",
        "author": "John Caleb",
        "description": "AI chat API powered by Google Gemini",
        "endpoints": {
            "/": "API information",
            "/chat": "POST - Send message to AI and get streaming response"
        }
    });
});

app.post("/chat", async (req: Request, res: Response) => {
    try {
        const { message, history } = req.body;

        if (!message) {
            res.status(400).json({ error: "Message is required" });
            return;
        }

        const model = caceAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || 'gemini-1.5-flash' });
        const msg = model.startChat({
            history: history || [],            
        });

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
        console.error("Error in /chat route:", error);
        if (!res.headersSent) {
            res.status(500).json({ error: "An error occurred processing your request" });
        }
    }
});

app.listen(PORT, () => console.log(`Cace AI API running at http://localhost:${PORT}`));