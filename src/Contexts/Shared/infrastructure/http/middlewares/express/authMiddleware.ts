import { Request, Response, NextFunction } from "express";
import { JwtTokenDecoder } from "@Shared/infrastructure/TokenDecoder/JwtTokenDecoder";

export const authMiddleware = (decoder: JwtTokenDecoder) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const auth = req.headers.authorization;

        if (!auth) return res.status(401).send("No token");

        try {
            req.tokenData = decoder.run(auth);
            next();
        } catch {
            return res.status(401).send("Invalid token");
        }
    };
};