import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Deal from "./models/Deal.js";

const app = express();
app.use(cors());

mongoose
  .connect("mongodb://localhost:27017/discountdealapp")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));


// READ-ONLY API ROUTES ----------------------------

// Get ALL deals
app.get("/deals", async (req, res) => {
  const deals = await Deal.find().lean();

  const cleaned = deals.map(d => {
    delete d._id;
    delete d.__v;
    return d;
  });

  res.json(cleaned);
});

// Get deal BY ID
app.get("/deals/:id", async (req, res) => {
  const deal = await Deal.findOne({ id: Number(req.params.id) }).lean();

  if (!deal) return res.status(404).json({ error: "Deal not found" });

  delete deal._id;
  delete deal.__v;

  res.json(deal);
});

app.listen(3000, () =>
  console.log("Read-Only Deal API running on http://localhost:3000")
);
