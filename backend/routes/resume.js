const express = require('express');
const OpenAI = require('openai');
const puppeteer = require('puppeteer');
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

// Real-time AI chat assistant for feedback
router.post('/ai-chat-feedback', async (req, res) => {
    try {
        const { message, context } = req.body;
        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                { 
                    role: 'system', 
                    content: `You are an expert resume assistant. Analyze the user's input and provide constructive feedback on phrasing, tone, and impact. If relevant, compare with the current context (role: ${context.title}, summary: ${context.summary}). Keep the response brief (max 100 words), professional, and actionable.` 
                },
                { role: 'user', content: message }
            ]
        });

        res.json({ reply: completion.choices[0].message.content });
    } catch (err) {
        console.error("AI Chat Error:", err);
        res.status(500).json({ msg: err.message });
    }
});

// ATS Optimization Engine
router.post('/ai-ats-optimize', async (req, res) => {
    try {
        const { resumeData, jobDescription } = req.body;
        if (!jobDescription) return res.status(400).json({ msg: "Job description is required" });

        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [{
                role: 'system',
                content: `You are an ATS (Applicant Tracking System) expert. Analyze the provided resume against the job description.
                1. Calculate a compatibility score (0-100).
                2. Identify 5-7 missing keywords or skills.
                3. Suggest 2-3 specific phrasing improvements.
                Return ONLY a JSON object:
                {
                    "score": number,
                    "missingKeywords": ["string"],
                    "phrasingSuggestions": ["string"]
                }`
            }, {
                role: 'user',
                content: `Resume: ${JSON.stringify(resumeData)}\n\nJob Description: ${jobDescription}`
            }],
            response_format: { type: "json_object" }
        });

        const analysis = JSON.parse(completion.choices[0].message.content);
        res.json(analysis);
    } catch (err) {
        console.error("ATS Optimization Error:", err);
        res.status(500).json({ msg: err.message });
    }
});

// Real-time template search endpoint
router.get('/searchTemplates', async (req, res) => {
    try {
        const { q } = req.query;
        const searchTerm = q?.toLowerCase() || '';
        
        // Mock remote templates - in a real app, you'd fetch from a database or external API
        const mockRemoteTemplates = [
            { id: 'tech', name: 'Tech Resume', description: 'Modern tech-focused template', category: 'Technology', isAts: true },
            { id: 'design', name: 'Design Portfolio', description: 'Creative design template', category: 'Creative', isAts: false },
            { id: 'academic', name: 'Academic CV', description: 'Academic and research template', category: 'Academic', isAts: true },
            { id: 'executive-pro', name: 'Executive Pro', description: 'Premium executive template', category: 'Executive', isAts: true },
            { id: 'minimalist', name: 'Minimalist', description: 'Clean and simple design', category: 'Minimal', isAts: true },
            { id: 'creative-pro', name: 'Creative Pro', description: 'Advanced creative template', category: 'Creative', isAts: false },
            { id: 'ats-optimized', name: 'ATS Optimized', description: 'Maximizes ATS compatibility', category: 'Professional', isAts: true },
            { id: 'startup', name: 'Startup Resume', description: 'Dynamic startup template', category: 'Technology', isAts: true }
        ];

        // Filter templates based on search term
        const filteredTemplates = mockRemoteTemplates.filter(template => 
            template.name.toLowerCase().includes(searchTerm) ||
            template.description.toLowerCase().includes(searchTerm) ||
            template.category.toLowerCase().includes(searchTerm)
        );

        res.json(filteredTemplates);
    } catch (err) {
        console.error("Error searching templates:", err);
        res.status(500).json({ msg: err.message });
    }
});

// Endpoint to generate PDF from HTML
router.post('/export-pdf', async (req, res) => {
    try {
        const { htmlContent } = req.body;
        if (!htmlContent) {
            return res.status(400).json({ msg: 'HTML content is required' });
        }

        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();

        await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

        const pdfBuffer = Buffer.from(await page.pdf({
            format: 'A4',
            printBackground: true,
            margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' }
        }));

        await browser.close();

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Length': pdfBuffer.length
        });
        res.send(pdfBuffer);
    } catch (err) {
        console.error("Error generating PDF:", err);
        res.status(500).json({ msg: err.message });
    }
});

module.exports = router;
