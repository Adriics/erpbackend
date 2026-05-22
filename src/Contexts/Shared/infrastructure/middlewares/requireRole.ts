import { Response, NextFunction } from "express"

export const requireRole = (role: string) => {
    return (req: any, res: Response, next: NextFunction) => {

        console.log("USER ROLE:", req.user?.role)
        console.log("REQUIRED ROLE:", role)

        if (!req.user) {
            return res.status(401).send("Unauthorized")
        }


        const userRole = req.user.role.toUpperCase()
        const requiredRole = role.toUpperCase()

        if (userRole !== requiredRole) {
            return res.status(403).json({
                message: `No tienes permisos. Rol actual: ${req.user.role}`,
            })
        }


        next()
    }
}