import { Request, Response, NextFunction } from "express"
import { verify } from "jsonwebtoken"

export const requireAuth = (
    req: any,
    res: Response,
    next: NextFunction,
) => {
    const auth = req.headers.authorization

    if (!auth) {
        return res.status(401).send("Unauthorized")
    }

    try {
        const token = auth.replace("Bearer ", "")

        const decoded = verify(token, process.env.JWT_PUBLIC_KEY!)

        req.user = decoded

        next()
    } catch (e) {
        return res.status(401).send("Invalid token")
    }
}