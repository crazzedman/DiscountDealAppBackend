import mongoose from "mongoose";

const DealSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  discountAmount: { type: Number, required: true },
  storeName: { type: String, required: true },
  category: { type: String, required: true },
  isOnline: { type: Boolean, required: true },

  location: { type: String, required: true },
  validUntil: { type: String, required: true },

  imageUrl: { type: String, default: null },

  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },

  websiteUrl: { type: String, default: null }
});

export default mongoose.model("Deal", DealSchema);
