import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import Order from "@/models/Order";

export async function POST(req: Request) {
  try {
    await connectDB();

    const user = verifyToken(req);
    if (!user) {
      return Response.json({ success: false }, { status: 401 });
    }

    // 1️⃣ Get cart
    const cart = await Cart.findOne({ user_id: user.userId });

    if (!cart || cart.items.length === 0) {
      return Response.json(
        { success: false, message: "Cart is empty" },
        { status: 400 }
      );
    }

    let subtotal = 0;
    const orderItems = [];

    // 2️⃣ Validate stock + calculate totals
    for (const item of cart.items) {
      const product = await Product.findById(item.product_id);

      if (!product) {
        return Response.json(
          { success: false, message: "Product not found" },
          { status: 404 }
        );
      }

      if (product.stock < item.quantity) {
        return Response.json(
          {
            success: false,
            message: `${product.name} is out of stock`,
          },
          { status: 400 }
        );
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        product_id: product._id,
        name: product.name,          // ✅ FIXED
        price: product.price,
        quantity: item.quantity,
        total: itemTotal,
      });

      // 3️⃣ Reduce stock
      product.stock -= item.quantity;
      await product.save();
    }

    const shipping = 0;
    const total = subtotal + shipping;

    // 4️⃣ Create Order
    await Order.create({
      user_id: user.userId,
      items: orderItems,
      subtotal,
      shipping,
      total,
      status: "pending",
    });

    // 5️⃣ Clear cart
    await Cart.deleteOne({ user_id: user.userId });

    return Response.json({ success: true });
  } catch (err) {
    console.error("ORDER PLACE ERROR:", err);
    return Response.json(
      { success: false, message: "Order failed" },
      { status: 500 }
    );
  }
}
