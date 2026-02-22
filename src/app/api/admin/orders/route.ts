import { connectDB } from "@/lib/db";
import { verifyAdmin } from "@/lib/admin";
import Order from "@/models/Order";


export async function GET(req: Request) {
  await connectDB();

 const admin = await verifyAdmin(req);
  if (!admin) {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 403 }
    );
  }

  const orders = await Order.find()
    .populate("user_id", "name email")
    .sort({ createdAt: -1 });

  return Response.json({
    success: true,
    orders,
  });
}
