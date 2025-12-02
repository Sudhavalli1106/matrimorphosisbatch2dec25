"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const food_routes_1 = __importDefault(require("./routes/food.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
console.log("inside index.ts");
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/api/foods", food_routes_1.default);
app.listen(PORT, () => {
    debugger;
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
//app.use(express.static("public"));
//# sourceMappingURL=index.js.map