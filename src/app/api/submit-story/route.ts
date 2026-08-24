import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { who, chapters, moods, preferences, booking } = body;

    if (!who?.recipient || !chapters?.chapters?.length || !booking?.email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    console.log("Story submitted:", JSON.stringify(body, null, 2));

    return NextResponse.json({
      success: true,
      message: "Story submitted successfully",
      id: `story-${Date.now()}`,
    });
  } catch (error) {
    console.error("Submission error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
