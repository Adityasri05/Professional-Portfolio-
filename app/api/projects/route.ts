import { NextRequest, NextResponse } from "next/server";
import { projects } from "@/data/projects";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawSlug = searchParams.get("slug");
  const rawCategory = searchParams.get("category");

  // Input sanitization
  const slug = rawSlug ? rawSlug.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 60) : null;
  const category = rawCategory ? rawCategory.trim().toLowerCase().replace(/[^a-z0-9 _-]/g, "").slice(0, 50) : null;

  if (slug) {
    const project = projects.find((p) => p.slug.toLowerCase() === slug || p.id.toLowerCase() === slug);
    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        {
          status: 404,
          headers: {
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        }
      );
    }
    return NextResponse.json(
      { success: true, project },
      {
        status: 200,
        headers: {
          "X-Content-Type-Options": "nosniff",
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  }

  let filtered = projects;
  if (category && category !== "all") {
    filtered = projects.filter((p) => p.category.toLowerCase().includes(category));
  }

  return NextResponse.json(
    {
      success: true,
      total: filtered.length,
      projects: filtered,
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

