import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Cart from "@/models/Cart";

export async function DELETE(req: Request) {
  await connectDB();

  const user = verifyToken(req);
  if (!user) {
    return Response.json({ success: false }, { status: 401 });
  }

  const { product_id } = await req.json();

  if (!product_id) {
    return Response.json(
      { success: false, message: "product_id required" },
      { status: 400 }
    );
  }

  const cart = await Cart.findOne({ user_id: user.userId });
  if (!cart) {
    return Response.json({ success: false }, { status: 404 });
  }

  cart.items = cart.items.filter(
    (i: any) => i.product_id.toString() !== product_id
  );

  await cart.save();

  return Response.json({ success: true });
}
