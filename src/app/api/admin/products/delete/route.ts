import { verifyAdmin } from "@/lib/admin";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export async function DELETE(req: Request) {
  const admin = await verifyAdmin(req);
  if (!admin) {
    return Response.json({ success: false }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return Response.json(
      { success: false, message: "Product id required" },
      { status: 400 }
    );
  }

  await connectDB();

  const product = await Product.findByIdAndDelete(id);

  if (!product) {
    return Response.json(
      { success: false, message: "Product not found" },
      { status: 404 }
    );
  }

  return Response.json({
    success: true,
    message: "Product deleted",
  });
}
