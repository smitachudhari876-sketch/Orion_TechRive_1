import express from 'express';
import { profiles } from '../data/profiles.js';
import { matchProfiles } from '../gemini.js';

const router = express.Router();

// GET all profiles
router.get('/', (req, res) => {
    res.json(profiles);
});

// POST create profile
router.post('/', (req, res) => {
    const profile = { id: Date.now().toString(), ...req.body };
    profiles.push(profile);
    res.status(201).json(profile);
});

// POST match
router.post('/match', async (req, res) => {
    try {
        const { profileId1, profileId2 } = req.body;
        const p1 = profiles.find(p => p.id === profileId1);
        const p2 = profiles.find(p => p.id === profileId2);

        if (!p1 || !p2) return res.status(404).json({ error: "Profile not found" });

        const matchResult = await matchProfiles(p1, p2);
        res.json(matchResult);
    } catch (error) {
        res.status(500).json({ error: "Matching failed" });
    }
});

export default router;
