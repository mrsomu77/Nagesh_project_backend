import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    // ✅ accept both name & full_name
    const full_name = body.name || body.full_name;
    const { email, password } = body;

    // ✅ proper validation
    if (!full_name || !email || !password) {
      return Response.json(
        { success: false, message: "All fields required" },
        { status: 400 }
      );
    }

    // ✅ check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return Response.json(
        { success: false, message: "Email already registered" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: full_name, // ✅ THIS was missing earlier
      email,
      password: hashedPassword,
      role: "user",
    });

    return Response.json({
      success: true,
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
      },
      message: "Signup successful",
    });

  } catch (err) {
    console.error("SIGNUP ERROR:", err);
    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
