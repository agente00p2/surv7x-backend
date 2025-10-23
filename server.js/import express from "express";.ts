import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/generate", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email required" });

    const prompt = `
You are an AI assistant that creates SURV7X Outreach Dossiers for federal IT/cyber staffing.
The contact email is ${email}.
Generate a one-page SURV7X dossier with:
- Company research (name, website, HQ, sector, services)
- Contact info (name, title, city/state)
- Short voicemail about SURV7X 72-hour cleared staffing
- Casual live call script
- Ready-to-send email
- 3–5 talking points
`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "system", content: prompt }]
    });

    res.json({ dossier: completion.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate dossier" });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`SURV7X backend running on port ${PORT}`));
