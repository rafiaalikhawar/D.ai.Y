import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return new NextResponse("Missing OPENAI_API_KEY", { status: 500 });
    }

    const { prompt } = await request.json();

    if (!prompt || typeof prompt !== "string") {
      return new NextResponse("Prompt is required", { status: 400 });
    }

    const image = await openai.images.generate({
      model: "dall-e-3",
      prompt,
      n: 1,
      size: "1024x1024",
    });

    const imageUrl = image.data[0]?.url;

    if (!imageUrl) {
      return new NextResponse("No image URL received", { status: 500 });
    }

    const imageResponse = await fetch(imageUrl);
    const blob = await imageResponse.blob();

    return new NextResponse(blob, {
      headers: {
        "Content-Type": imageResponse.headers.get("Content-Type") || "image/png",
      },
    });
  } catch (error) {
    console.error("Error generating image:", error);
    return new NextResponse("Error generating image", { status: 500 });
  }
}
