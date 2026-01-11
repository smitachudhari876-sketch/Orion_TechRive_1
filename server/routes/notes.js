import express from 'express';
import { notes } from '../data/notes.js';
import { summarizeNotes } from '../gemini.js';

const router = express.Router();

// GET all notes
router.get('/', (req, res) => {
    const { semester } = req.query;
    if (semester) {
        const filtered = notes.filter(n => n.semester === semester);
        return res.json(filtered);
    }
    res.json(notes);
});

// POST create note
router.post('/', (req, res) => {
    const { title, content, file, semester } = req.body;
    const newNote = {
        id: Date.now().toString(),
        title,
        content: file || content,
        summary: "",
        semester
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});

// POST summarize note
router.post('/:id/summarize', async (req, res) => {
    try {
        const { content } = req.body;
        const note = notes.find(n => n.id === req.params.id);
        if (!note) return res.status(404).json({ error: "Note not found" });

        const textToSummarize = content || note.content;
        console.log(`Summarizing note ${req.params.id}, length: ${textToSummarize?.length || 0}`);

        if (!textToSummarize) {
            return res.status(400).json({ error: "No content to summarize" });
        }

        const summary = await summarizeNotes(textToSummarize);
        note.summary = summary;

        res.json(note);
    } catch (error) {
        console.error("Summarization Route Error:", error);
        res.status(500).json({ error: "Summarization failed" });
    }
});

export default router;
