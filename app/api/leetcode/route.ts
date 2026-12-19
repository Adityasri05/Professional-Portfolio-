import { NextResponse } from "next/server";
import { profile } from "@/data/profile";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      username: profile.leetcode.username,
      totalSolved: profile.leetcode.solved,
      primaryLanguage: profile.leetcode.primaryLanguage,
      topics: profile.leetcode.topics,
      profileUrl: profile.leetcode.profileUrl,
      updatedAt: new Date().toISOString().split("T")[0],
    },
    {
      status: 200,
      headers: {
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
