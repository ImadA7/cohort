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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const pg_1 = require("pg");
const app = (0, express_1.default)();
app.use(express_1.default.json());
// Connect to Neon PostgreSQL
const pgClient = new pg_1.Client({
    connectionString: "postgresql://neondb_owner:npg_8gveALQCdt9a@ep-super-darkness-a4di98rb-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require",
});
pgClient.connect();
// Signup endpoint
app.post("/signup", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, email, password } = req.body;
    try {
        const insertQuery = "INSERT INTO users (username, email, password) VALUES ($1, $2, $3)";
        yield pgClient.query(insertQuery, [username, email, password]);
        res.json({ message: "You have signed up" });
    }
    catch (e) {
        console.error(e);
        res.status(500).json({ message: "Error while signing up" });
    }
}));
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
