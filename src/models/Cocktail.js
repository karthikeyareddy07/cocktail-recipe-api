const mongoose = require("mongoose");

const cocktailSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    glass: {
      type: String,
      default: "",
      trim: true
    },
    ingredients: {
      type: [String],
      required: true,
      validate: {
        validator(value) {
          return Array.isArray(value) && value.some((item) => item.trim());
        },
        message: "At least one ingredient is required"
      }
    },
    instructions: {
      type: String,
      required: true,
      trim: true
    },
    imageUrl: {
      type: String,
      default: ""
    },
    imagePublicId: {
      type: String,
      default: ""
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cocktail", cocktailSchema);
