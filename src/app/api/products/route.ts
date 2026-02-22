import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export async function GET() {
  await connectDB();

  const products = await Product.find();

  const formatted = products.map((p: any) => ({
    id: p._id.toString(), // 👈 IMPORTANT
    name: p.title || p.name,        // 👈 MAP title → name
    slug: p.slug || "",
    price: p.price,
    stock: p.stock,
    image_url: p.image_url || null,
    brand: p.brand || null,
    compare_price: p.compare_price || null,
    is_featured: p.is_featured || false,
    is_active: true,
  }));

  return Response.json({
    success: true,
    products: formatted,
  });
}
