import { Router } from 'express';
import { Alert } from '../models/alert.model';
import { verifyJWT } from '../middleware/auth.middleware';

const router = Router();

// Create an alert (Admin only)
router.post('/', verifyJWT, async (req: any, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: "Unauthorized: Admins only" });
        }

        const { title, message, type, district } = req.body;

        if (!title || !message) {
            return res.status(400).json({ message: "Title and Message are required" });
        }

        const alert = await Alert.create({
            title,
            message,
            type: type || 'info',
            district
        });

        return res.status(201).json({
            message: "Alert broadcasted successfully",
            data: alert
        });
    } catch (error) {
        console.error("Error creating alert:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

// Get active alerts
router.get('/', async (req, res) => {
    try {
        const { district } = req.query;
        let query: any = { active: true };

        // If district is provided, fetch alerts for that district OR city-wide alerts (null district)
        if (district) {
            query.$or = [
                { district: district },
                { district: null },
                { district: "" } // Handle empty string case
            ];
        }

        const alerts = await Alert.find(query).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Alerts fetched successfully",
            data: alerts
        });
    } catch (error) {
        console.error("Error fetching alerts:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

export default router;
