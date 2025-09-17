import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// ✅ MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/disasteraid", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// ✅ Import Routes
import alertsRoute from "./routes/alerts.js";
import volunteersRoute from "./routes/volunteers.js";
import resourcesRoute from "./routes/resources.js";
import sheltersRoute from "./routes/shelters.js";
import medicalRoute from "./routes/medical.js";
import analyticsRoute from "./routes/analytics.js";
import trainingRoutes from "./routes/trainingRoutes.js";
import logisticsRoutes from "./routes/logistics.js";
import mentalHealthRoutes from "./routes/mentalHealth.js";
import notificationsRoute from "./routes/notifications.js";


// ✅ Use Routes
app.use("/api/sos", alertsRoute);
app.use("/api/volunteers", volunteersRoute);
app.use("/api/resources", resourcesRoute);
app.use("/api/shelters", sheltersRoute);
app.use("/api/medical", medicalRoute);
app.use("/api/analytics", analyticsRoute);
app.use("/api/training", trainingRoutes);
app.use("/api/logistics", logisticsRoutes);
app.use("/api/mentalhealth", mentalHealthRoutes);
app.use("/api/notifications", notificationsRoute);


// ✅ Root route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
