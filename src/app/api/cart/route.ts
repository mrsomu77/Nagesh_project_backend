import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Cart from "@/models/Cart";
import Product from "@/models/Product";

export async function GET(req: Request) {
  await connectDB();

  const user = verifyToken(req);
  if (!user) {
    return Response.json({ success: false }, { status: 401 });
  }

  const cart = await Cart.findOne({ user_id: user.userId });

  if (!cart) {
    return Response.json({ success: true, items: [] });
  }

  const items = await Promise.all(
    cart.items.map(async (item: any) => {
      const product = await Product.findById(item.product_id);
      let cart = await Cart.findOne({ user_id: user.userId });
      if (!cart) {
  cart = await Cart.create({
    user_id: user.userId,   // 🔥 REQUIRED
    items: [{ product_id: item.product_id, quantity: item.quantity }],
  });
}
      if (!product) return null;

      return {
        id: item.product_id,
        product_id: item.product_id,
        quantity: item.quantity,
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          image_url: product.image_url,
        },
      };
    })
  );

  return Response.json({
    success: true,
    items: items.filter(Boolean),
  });
}
