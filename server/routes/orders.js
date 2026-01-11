import express from 'express';
import { orders } from '../data/orders.js';
import { estimateFoodPrep } from '../gemini.js';

const router = express.Router();

// GET all orders
router.get('/', (req, res) => {
    res.json(orders);
});

// POST create order
router.post('/', async (req, res) => {
    try {
        const { items, category, pickupTime } = req.body;

        // AI Estimation
        const itemsList = Array.isArray(items) ? items.join(", ") : items;
        const estimatedTime = await estimateFoodPrep(itemsList);

        const newOrder = {
            id: Date.now().toString(),
            items,
            category,
            pickupTime,
            aiEstimate: `${estimatedTime} mins`,
            status: "Preparing"
        };

        orders.push(newOrder);
        res.status(201).json(newOrder);
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({ error: "Failed to create order" });
    }
});

// POST update status
router.post('/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // "Ready"

    const order = orders.find(o => o.id === id);
    if (!order) return res.status(404).json({ error: "Order not found" });

    order.status = status;
    res.json(order);
});

export default router;
