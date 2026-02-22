import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Order from "@/models/Order";

export async function GET(req: Request) {
  try {
    await connectDB();

    const user = verifyToken(req);
    if (!user) {
      return Response.json({ success: false }, { status: 401 });
    }

    const orders = await Order.find({ user_id: user.userId })
      .sort({ createdAt: -1 });

    return Response.json({
      success: true,
      orders,
    });
  } catch (err) {
    console.error("ORDER LIST ERROR:", err);
    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
