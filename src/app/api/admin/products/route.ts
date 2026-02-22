import { connectDB } from "@/lib/db";
import { verifyAdmin } from "@/lib/admin";
import Product from "@/models/Product";

export async function GET(req: Request) {
  await connectDB();

  const admin = await verifyAdmin(req);
    if (!admin) {
      return Response.json({ success: false }, { status: 403 });
    }

  const products = await Product.find().sort({ createdAt: -1 });

  return Response.json({
    success: true,
    products,
  });
}

export async function POST(req: Request) {
  await connectDB();

  const admin = await verifyAdmin(req);
    if (!admin) {
      return Response.json({ success: false }, { status: 403 });
    }

  const body = await req.json();

  const product = await Product.create({
    name: body.name,
    slug: body.slug,
    description: body.description,
    price: body.price,
    compare_price: body.compare_price,
    image_url: body.image_url,
    stock: body.stock,
    brand: body.brand,
    is_featured: body.is_featured || false,
    is_active: true,
  });

  return Response.json({ success: true, product });
}
