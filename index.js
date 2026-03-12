import express,{json} from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import createAdminIfNotExists from "./utils/createAdmin.js";

dotenv.config();

const app = express();

app.use(cors({
    origin:'*',
    credentials:true
}))
app.use(json());

connectDB();

await createAdminIfNotExists(); //Default credential setting

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});