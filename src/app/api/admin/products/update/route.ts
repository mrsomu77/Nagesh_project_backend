import { verifyAdmin } from "@/lib/admin";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export async function PATCH(req: Request) {
  const admin = await verifyAdmin(req);
  if (!admin) {
    return Response.json({ success: false }, { status: 403 });
  }

  const body = await req.json();
  const { id, ...updates } = body;

  if (!id) {
    return Response.json(
      { success: false, message: "Product id is required" },
      { status: 400 }
    );
  }

  await connectDB();

  // 🔥 Prevent category_id: null crash
  if (updates.category_id === null) {
    delete updates.category_id;
  }

  const product = await Product.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true }
  );

  if (!product) {
    return Response.json(
      { success: false, message: "Product not found" },
      { status: 404 }
    );
  }

  return Response.json({
    success: true,
    product,
  });
}
