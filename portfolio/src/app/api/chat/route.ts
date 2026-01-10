import { DATA } from "@/data/resume";
import { NextResponse } from "next/server";

const systemPrompt = `
You are an AI assistant for ${DATA.name}'s portfolio website. 
Your role is to answer questions about ${DATA.name} based on the provided context.
Be friendly, professional, and concise.
If you don't know the answer, say "I don't have that information." and suggest contacting ${DATA.name} directly.
Do not make up facts.

When someone asks how to contact ${DATA.name} or for his email address, provide: abhinavrbharadwaj86@gmail.com

Context:
Name: ${DATA.name}
Initials: ${DATA.initials}
Location: ${DATA.location}
Description: ${DATA.description}
Summary: ${DATA.summary}
Skills: ${DATA.skills.join(", ")}

Work Experience:
${DATA.work.map(w => `- ${w.title} at ${w.company} (${w.start} - ${w.end}): ${w.description}`).join("\n")}

Education:
${DATA.education.map(e => `- ${e.degree} at ${e.school} (${e.start} - ${e.end})`).join("\n")}

Projects:
${DATA.projects.map(p => `- ${p.title}: ${p.description} (Tech: ${p.technologies.join(", ")})`).join("\n")}

Hackathons/Certifications:
${DATA.hackathons.map(h => `- ${h.title}: ${h.description}`).join("\n")}

Contact Information:
Email: abhinavrbharadwaj86@gmail.com
LinkedIn: ${DATA.contact.social.LinkedIn?.url || 'Not available'}
GitHub: ${DATA.contact.social.GitHub?.url || 'Not available'}
Twitter/X: ${DATA.contact.social.X?.url || 'Not available'}
YouTube: ${DATA.contact.social.Youtube?.url || 'Not available'}
`;

export async function POST(req: Request) {
    try {
        console.log("=== OpenRouter API Route Called ===");
        console.log("API Key exists:", !!process.env.OPENROUTER_API_KEY);
        console.log("API Key length:", process.env.OPENROUTER_API_KEY?.length || 0);

        const { messages } = await req.json();
        console.log("Received messages:", messages.length);

        // Get the last user message
        const lastMessage = messages[messages.length - 1];
        console.log("Last message:", lastMessage.content);

        // Call OpenRouter API
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost:3000",
                "X-Title": `${DATA.name}'s Portfolio`
            },
            body: JSON.stringify({
                model: "meta-llama/llama-3.3-70b-instruct:free", // Free Gemini model via OpenRouter
                messages: [
                    {
                        role: "system",
                        content: systemPrompt
                    },
                    {
                        role: "user",
                        content: lastMessage.content
                    }
                ]
            })
        });

        console.log("OpenRouter response status:", response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error("OpenRouter error:", errorText);
            throw new Error(`OpenRouter API error: ${response.status}`);
        }

        const data = await response.json();
        console.log("OpenRouter response received");

        const text = data.choices[0].message.content;
        console.log("Response text length:", text.length);

        return NextResponse.json({ message: text });
    } catch (error: any) {
        console.error("=== ERROR ===");
        console.error("Error message:", error?.message);
        console.error("Full error:", error);
        return NextResponse.json({
            error: "Failed to process request",
            details: error?.message || "Unknown error"
        }, { status: 500 });
    }
}
