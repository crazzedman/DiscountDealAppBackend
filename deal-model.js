import mongoose from "mongoose";

const dealSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: String,
  description: String,
  discountAmount: Number,
  storeName: String,
  category: String,
  isOnline: Boolean,
  location: String,
  validUntil: String,
  imageUrl: String,
  latitude: Number,
  longitude: Number,
  websiteUrl: String
});

const Deal = mongoose.model("Deal", dealSchema);

export default Deal;
