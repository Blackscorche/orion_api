"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const morgan_1 = __importDefault(require("morgan"));
const body_parser_1 = __importDefault(require("body-parser"));
const generative_ai_1 = require("@google/generative-ai");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(body_parser_1.default.urlencoded({ extended: true }));
app.use(body_parser_1.default.json());
app.use(express_1.default.json());
app.use((0, morgan_1.default)("dev"));
dotenv_1.default.config();
const PORT = 2024;
const caceAI = new generative_ai_1.GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');
var localDb = [];
app.get("/todos", (req, res) => {
    res.json(localDb);
});
app.get("/todos/:id", (req, res) => {
    const lookId = req.params.id;
    const nePar = parseInt(lookId);
    const dbProp = localDb.find(p => p.Id === nePar);
    res.json(dbProp);
});
app.post("/todos", (req, res) => {
    var reqTodo = req.body.todo;
    var newTodo = { "Id": Date.now(), "Todo": reqTodo };
    localDb.push(newTodo);
    res.json(newTodo);
});
app.get("/", (req, res) => {
    res.json({ "App Name": "Cace AI & Todos", "Author": "John Caleb", "Paths": ["/todos", "/"] });
});
app.post("/cace", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, e_1, _b, _c;
    try {
        const model = caceAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || '' });
        const msg = model.startChat({
            history: req.body.history,
        });
        const message = req.body.message;
        const msgRes = yield msg.sendMessageStream(message);
        // Set headers for streaming
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Transfer-Encoding', 'chunked');
        try {
            for (var _d = true, _e = __asyncValues(msgRes.stream), _f; _f = yield _e.next(), _a = _f.done, !_a; _d = true) {
                _c = _f.value;
                _d = false;
                const chunk = _c;
                const chunkText = chunk.text();
                res.write(chunkText); // Use res.write to send chunks
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (!_d && !_a && (_b = _e.return)) yield _b.call(_e);
            }
            finally { if (e_1) throw e_1.error; }
        }
        res.end(); // End the response when the stream is finished
    }
    catch (error) {
        console.error("Error in /cace route:", error);
        if (!res.headersSent) {
            res.status(500).send("An error occurred");
        }
    }
}));
app.get("/cace", (req, res) => {
    res.json({ "name": "cace Entry" });
});
app.listen(PORT, () => console.log(`Live at port: ${PORT}`));
