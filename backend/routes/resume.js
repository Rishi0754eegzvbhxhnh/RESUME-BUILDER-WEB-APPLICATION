const express = require('express');
const OpenAI = require('openai');
const router = express.Router();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Public AI Generation text completion endpoint
router.post('/ai-generate', async (req, res) => {
    try {
        const { section, prompt } = req.body;
        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [{ role: 'user', content: `Generate 4-6 bullet points for a resume ${section}: ${prompt}. Keep professional and concise.` }]
        });

        const generated = completion.choices[0].message.content.split('\n').filter(line => line.trim());
        res.json({ generatedBullets: generated });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// Endpoint to extract URLs from text
router.post('/ai-extract-urls', async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ msg: 'Text is required' });

        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [{
                role: 'user',
                content: `You are a helpful assistant. Extract links from the following text. Look for a GitHub URL, a LinkedIn URL, and any other website URLs. Return ONLY a valid JSON object with the following structure:
                {
                    "github": "url or empty string",
                    "linkedin": "url or empty string",
                    "websites": ["url1", "url2", ...]
                }
                Text to analyze:
                ${text}`
            }],
            response_format: { type: "json_object" }
        });

        const extracted = JSON.parse(completion.choices[0].message.content);
        res.json(extracted);
    } catch (err) {
        console.error("Error extracting URLs:", err);
        res.status(500).json({ msg: err.message });
    }
});

module.exports = router;
