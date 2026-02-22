import jwt from "jsonwebtoken";

export function verifyToken(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      console.log("NO AUTH HEADER");
      return null;
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      console.log("NO TOKEN");
      return null;
    }

    const decoded: any = jwt.verify(
      token,
      process.env.JWT_SECRET!
    );

    console.log("DECODED:", decoded); // 🔥 DEBUG

    return {
      userId: decoded.userId,
    };
  } catch (err) {
    console.log("VERIFY ERROR:", err);
    return null;
  }
}
