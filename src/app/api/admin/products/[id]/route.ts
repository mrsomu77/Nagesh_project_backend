import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Product from "@/models/Product";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  await connectDB();

  const user = verifyToken(req);
  if (!user || user.role !== "admin") {
    return Response.json({ success: false }, { status: 403 });
  }

  const body = await req.json();

  const product = await Product.findByIdAndUpdate(
    params.id,
    body,
    { new: true }
  );

  if (!product) {
    return Response.json(
      { success: false, message: "Product not found" },
      { status: 404 }
    );
  }

  return Response.json({ success: true, product });
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  await connectDB();

  const user = verifyToken(req);
  if (!user || user.role !== "admin") {
    return Response.json({ success: false }, { status: 403 });
  }

  await Product.findByIdAndDelete(params.id);

  return Response.json({ success: true });
}
