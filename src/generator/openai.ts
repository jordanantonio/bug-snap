import type { Report } from "./model";
import { instruction, decode } from "./vision";
export async function openai(
  report: Report,
  png: string,
  key: string,
  model = "gpt-4.1-mini",
) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: instruction(report) },
            { type: "image_url", image_url: { url: png } },
          ],
        },
      ],
    }),
  });
  if (!response.ok)
    throw Error(
      "OpenAI returned " +
        response.status +
        ". Check key, model and image size.",
    );
  return decode((await response.json()).choices[0].message.content);
}
