import mongoose, { Schema, models } from "mongoose";

const CartSchema = new Schema(
  {
    user_id: {
      type: String,
      required: true,
      unique: true, // one cart per user
    },

    items: [
      {
        product_id: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],
  },
  { timestamps: true }
);

export default models.Cart || mongoose.model("Cart", CartSchema);
