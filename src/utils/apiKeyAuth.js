import { findByApiKey } from "../models/user.model.js";

export const apiKeyAuth = (req, res, next) => {
    const apiKey = req.header('x-api-key');
    if (!apiKey) {
        return res.status(401).json({ error: 'API Key required' });
    }

    const user = findByApiKey(apiKey);

    if (!user) {
        return res.status(403).json({ error: 'Invalid API Key' });
    }

    req.user = user;
    next();
};
