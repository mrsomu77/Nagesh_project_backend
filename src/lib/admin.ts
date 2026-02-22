import { verifyToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function verifyAdmin(req: Request) {
  await connectDB();

  const tokenData = verifyToken(req);
  if (!tokenData) {
    console.log("❌ No token data");
    return null;
  }

  const user = await User.findById(tokenData.userId);

  if (!user) {
    console.log("❌ User not found");
    return null;
  }

  if (user.role !== "admin") {
    console.log("❌ Not an admin");
    return null;
  }

  console.log("✅ Admin verified:", user.email);
  return user;
}
