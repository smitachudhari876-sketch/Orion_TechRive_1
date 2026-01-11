import express from 'express';
import { leaves } from '../data/leaves.js';
import { generateFormalLeave, analyzeLeaveReason } from '../gemini.js';

const router = express.Router();

// GET all leaves
router.get('/', (req, res) => {
    res.json(leaves);
});

// POST formalize reason
router.post('/formalize', async (req, res) => {
    try {
        const { reason, studentName } = req.body;
        if (!reason || !studentName) {
            return res.status(400).json({ error: "Missing reason or studentName" });
        }
        const aiLetter = await generateFormalLeave(reason, studentName, "Authority");
        res.json({ aiLetter });
    } catch (error) {
        console.error("Formalize Route Error:", error);
        res.status(500).json({ error: "Formalization failed" });
    }
});

// POST create leave request
router.post('/', async (req, res) => {
    try {
        const { studentName, authority, reason, fromDate, toDate, type, attendance } = req.body;

        // Attendance Rule
        const att = parseFloat(attendance);
        if (att < 80 && !reason.toLowerCase().includes("emergency")) {
            return res.status(400).json({
                error: "Attendance below 80%. Leave only allowed in emergencies."
            });
        }

        // AI Processing
        const aiLetter = await generateFormalLeave(reason, studentName, authority);
        const nlpInsights = await analyzeLeaveReason(reason);

        const newLeave = {
            id: Date.now().toString(),
            studentName,
            authority,
            type,
            fromDate,
            toDate,
            originalReason: reason,
            aiLetter,
            attendance,
            nlpInsights: {
                sentiment: nlpInsights.sentiment,
                urgency: nlpInsights.urgency,
                keywords: nlpInsights.keywords,
                explanation: nlpInsights.explanation,
                validityScore: nlpInsights.validityScore
            },
            status: "Pending",
            qrCode: ""
        };

        leaves.push(newLeave);
        res.status(201).json(newLeave);
    } catch (error) {
        console.error("Error creating leave:", error);
        res.status(500).json({ error: "Failed to create leave request" });
    }
});

// POST approve/reject
router.post('/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // "Approved" or "Rejected"

    const leaveIndex = leaves.findIndex(l => l.id === id);
    if (leaveIndex === -1) return res.status(404).json({ error: "Leave not found" });

    leaves[leaveIndex].status = status;

    if (status === "Approved") {
        leaves[leaveIndex].qrCode = `LEAVE-${id}`;
    }

    res.json(leaves[leaveIndex]);
});

// GET verify leave
router.get('/verify/:id', (req, res) => {
    const { id } = req.params;
    // Check both ID and qrCode (some might pass LEAVE-ID)
    const leave = leaves.find(l => l.id === id || l.qrCode === id);

    if (!leave) {
        return res.json({ valid: false, message: "Invalid Hash: Node not found in registry." });
    }

    if (leave.status === 'Approved') {
        res.json({
            valid: true,
            message: `Handshake Verified: Student ${leave.studentName} is authorized for transit.`,
            studentName: leave.studentName,
            type: leave.type
        });
    } else {
        res.json({
            valid: false,
            message: `Node Denied: Current status is ${leave.status}. Clear protocol required.`
        });
    }
});

export default router;
