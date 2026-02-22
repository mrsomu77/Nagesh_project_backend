import { connectDB } from "@/lib/db";
import { verifyAdmin } from "@/lib/admin";import User from "@/models/User";
import Product from "@/models/Product";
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

  const usersCount = await User.countDocuments();
  const productsCount = await Product.countDocuments();
  const orders = await Order.find();

  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.total || 0),
    0
  );

  return Response.json({
    success: true,
    stats: {
      users: usersCount,
      products: productsCount,
      orders: orders.length,
      revenue: totalRevenue,
    },
  });
}
