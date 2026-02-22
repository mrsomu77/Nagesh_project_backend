import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Cart from "@/models/Cart";

export async function PATCH(req: Request) {
  await connectDB();

  const user = verifyToken(req);
  if (!user) {
    return Response.json({ success: false }, { status: 401 });
  }

  const { product_id, quantity } = await req.json();

  if (!product_id || quantity < 1) {
    return Response.json(
      { success: false, message: "Invalid quantity" },
      { status: 400 }
    );
  }

  const cart = await Cart.findOne({ user_id: user.userId });
  if (!cart) {
    return Response.json({ success: false }, { status: 404 });
  }

  const item = cart.items.find(
    (i: any) => i.product_id.toString() === product_id
  );

  if (!item) {
    return Response.json({ success: false }, { status: 404 });
  }

  item.quantity = quantity;
  await cart.save();

  return Response.json({ success: true });
}
