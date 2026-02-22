import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Product from "@/models/Product";
import Order from "@/models/Order";

export async function POST(req: Request) {
  try {
    await connectDB();

    const user = verifyToken(req);
    if (!user) {
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { productId, quantity } = await req.json();

    const product = await Product.findById(productId);

    if (!product) {
      return Response.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    if (product.stock < quantity) {
      return Response.json(
        { success: false, message: "Out of stock" },
        { status: 400 }
      );
    }

    // Reduce stock
    product.stock -= quantity;
    await product.save();

    // Create order
    const order = await Order.create({
      userId: user.userId,
      productId,
      quantity,
      total: product.price * quantity,
    });

    return Response.json({
      success: true,
      message: "Order placed",
      order,
    });
  } catch (err) {
    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
