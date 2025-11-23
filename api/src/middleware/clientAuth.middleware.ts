import { NextFunction, Request, Response } from 'express';
import Client from '../models/client.model';

/**
 * Middleware to authenticate OAuth2 clients
 * Extracts client_id and client_secret from request body and validates them
 */
export const authenticateClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const clientId = req.body.client_id;
        const clientSecret = req.body.client_secret;

        if (!clientId || !clientSecret) {
            return res.status(401).json({
                error: 'invalid_client',
                error_description: 'Client authentication failed'
            });
        }

        // Find client in database
        const client = await Client.findOne({ clientId });

        if (!client) {
            return res.status(401).json({
                error: 'invalid_client',
                error_description: 'Client authentication failed'
            });
        }

        // Verify client secret
        if (client.clientSecret !== clientSecret) {
            return res.status(401).json({
                error: 'invalid_client',
                error_description: 'Client authentication failed'
            });
        }

        // Attach client to request for oauth2orize to use
        (req as any).user = client;

        next();
    } catch (error) {
        return res.status(500).json({
            error: 'server_error',
            error_description: 'Internal server error'
        });
    }
};
