import { verifyAdmin } from "@/lib/admin";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export async function POST(req: Request) {
  const admin = await verifyAdmin(req);
  if (!admin) {
    return Response.json({ success: false }, { status: 403 });
  }

  const body = await req.json();

  const {
    name,
    slug,
    description,
    price,
    compare_price,
    image_url,
    images,
    category_id,
    stock,
    sku,
    brand,
    specifications,
    is_featured,
    is_active,
  } = body;

  if (!name || !slug || !price) {
    return Response.json(
      { success: false, message: "Name, slug and price are required" },
      { status: 400 }
    );
  }

  await connectDB();

  const product = await Product.create({
    name,
    slug,
    description,
    price,
    compare_price,
    image_url,
    images: images || [],
    category_id: category_id || undefined, // 🔥 VERY IMPORTANT
    stock: stock || 0,
    sku,
    brand,
    specifications,
    is_featured: is_featured ?? false,
    is_active: is_active ?? true,
  });

  return Response.json({
    success: true,
    product,
  });
}
