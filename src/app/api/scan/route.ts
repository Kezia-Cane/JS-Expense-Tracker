import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    try {
        const { imageUrl } = await request.json();

        if (!imageUrl) {
            return NextResponse.json({ error: "Image URL is required" }, { status: 400 });
        }

        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "your-openai-key-here") {
            // Return mock data if key is not set to allow UI testing
            return NextResponse.json({
                merchant: "Mock Merchant",
                amount: 750.50,
                date: new Date().toISOString().split('T')[0],
                category: "Food",
                confidence: 0.95,
                isMock: true
            });
        }

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini", // Cost-effective and capable of vision
            messages: [
                {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: "Analyze this receipt and extract: 1. Merchant Name 2. Total Amount (number only) 3. Date (YYYY-MM-DD or best guess) 4. Category from this list: [Gas, Car Rental, Food, Cafe Orders, Office Supplies, Utilities, Transport, Others]. Return ONLY JSON format: { \"merchant\": \"string\", \"amount\": number, \"date\": \"string\", \"category\": \"string\" }"
                        },
                        {
                            type: "image_url",
                            image_url: {
                                url: imageUrl,
                            },
                        },
                    ],
                },
            ],
            response_format: { type: "json_object" },
        });

        const content = response.choices[0].message.content;
        if (!content) throw new Error("No content returned from OpenAI");

        const extraction = JSON.parse(content);

        return NextResponse.json(extraction);
    } catch (error: any) {
        console.error("AI Scanning Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
