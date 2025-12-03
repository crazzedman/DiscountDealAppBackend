import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Deal from "./models/Deal.js";

dotenv.config(); 

const app = express();
app.use(cors());

const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log("✔ Connected to MongoDB Atlas"))
  .catch(err => {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1);
  });


app.get("/deals", async (req, res) => {
  try {
    const deals = await Deal.find().lean();

    const cleaned = deals.map(d => {
      delete d._id;
      delete d.__v;
      return d;
    });

    res.json(cleaned);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/deals/:id", async (req, res) => {
  try {
    const deal = await Deal.findOne({ id: Number(req.params.id) }).lean();

    if (!deal) return res.status(404).json({ error: "Deal not found" });

    delete deal._id;
    delete deal.__v;

    res.json(deal);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✔ Read-Only Deal API running on port ${PORT}`);
});
