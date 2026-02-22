import mongoose, { Schema, models } from "mongoose";

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true },

    description: String,

    price: { type: Number, required: true },
    compare_price: Number,

    image_url: String,
    images: [String],

    category_id: String,

    stock: { type: Number, default: 0 },

    sku: String,
    brand: String,

    specifications: {
      type: Map,
      of: String,
    },

    is_featured: { type: Boolean, default: false },
    is_active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// 🔥 Important transform
ProductSchema.set("toJSON", {
  transform: (_: any, ret: any) => {
    ret.id = ret._id?.toString();
    delete ret._id;
    delete ret.__v;
  },
});


export default models.Product || mongoose.model("Product", ProductSchema);
