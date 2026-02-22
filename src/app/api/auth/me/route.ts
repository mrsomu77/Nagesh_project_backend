import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import User from "@/models/User";

export async function GET(req: Request) {
  await connectDB();

  const userData = verifyToken(req);
  if (!userData) {
    return Response.json({ success: false }, { status: 401 });
  }

  const user = await User.findById(userData.userId).select("-password");

  if (!user) {
    return Response.json({ success: false }, { status: 404 });
  }

  return Response.json({
    success: true,
    user: {
      id: user._id.toString(),
      email: user.email,
      name: user.name, // ✅ NOW IT WILL EXIST
      role: user.role, 
    },
  });
}
