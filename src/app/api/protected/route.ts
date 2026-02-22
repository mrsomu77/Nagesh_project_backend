import { verifyToken } from "@/lib/auth";

export async function GET(req: Request) {
  const user = verifyToken(req);

  if (!user) {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  return Response.json({
    success: true,
    message: "Protected data",
    user,
  });
}
