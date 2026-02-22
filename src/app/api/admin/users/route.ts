import { verifyAdmin } from "@/lib/admin";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function GET(req: Request) {
  const admin = await verifyAdmin(req);

  if (!admin) {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 403 }
    );
  }

  await connectDB();

  const users = await User.find().select("-password");

  return Response.json({
    success: true,
    users,
  });
}
