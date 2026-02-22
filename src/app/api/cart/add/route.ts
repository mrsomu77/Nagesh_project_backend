import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Cart from "@/models/Cart";

export async function POST(req: Request) {
  try {
    await connectDB();

     console.log("HEADERS:", req.headers.get("authorization"));

    const user = verifyToken(req);
    if (!user) {
      return Response.json({ success: false }, { status: 401 });
    }

    console.log("USER FROM TOKEN:", user);

    const body = await req.json();
    const product_id = body.product_id;
    const quantity = body.quantity || 1;

    if (!product_id) {
      return Response.json(
        { success: false, message: "product_id required" },
        { status: 400 }
      );
    }

    let cart = await Cart.findOne({ user_id: user.userId });

    // ✅ CREATE NEW CART
    if (!cart) {
      await Cart.create({
        user_id: user.userId,
        items: [{ product_id, quantity }],
      });

      return Response.json({ success: true });
    }

    // ✅ Ensure items exists
    if (!cart.items) {
      cart.items = [];
    }

    const existing = cart.items.find(
      (i: any) => i.product_id == product_id
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({ product_id, quantity });
    }

    await cart.save();

    return Response.json({ success: true });

  } catch (err) {
    console.error("CART ADD ERROR:", err);
    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
