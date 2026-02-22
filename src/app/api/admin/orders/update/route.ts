import { connectDB } from "@/lib/db";
import { verifyAdmin } from "@/lib/admin";
import Order from "@/models/Order";

export async function PATCH(req: Request) {
  await connectDB();

  const admin = await verifyAdmin(req);
  if (!admin) {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 403 }
    );
  }

  const { orderId, status } = await req.json();

  const allowed = ["pending", "paid", "shipped", "delivered", "cancelled"];
  if (!allowed.includes(status)) {
    return Response.json(
      { success: false, message: "Invalid status" },
      { status: 400 }
    );
  }

  const order = await Order.findByIdAndUpdate(
    orderId,
    { status },
    { new: true }
  );

  if (!order) {
    return Response.json({ success: false }, { status: 404 });
  }

  return Response.json({ success: true });
}
