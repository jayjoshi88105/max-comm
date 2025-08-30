const mongoose = require("mongoose");

const subcategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
  },
  { _id: true } // generates unique ObjectId for each subcategory
);

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    subcategories: [subcategorySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", categorySchema);
