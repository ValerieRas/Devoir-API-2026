import "dotenv/config";
import { NextFunction, Request, Response } from 'express';

export const checkBasicAuth = (req :Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers["authorization"];
    const Username = req.headers["username"];
    const pwd = req.headers["password"];

    if (!authHeader || !authHeader.startsWith("Basic ")) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const base64Credentials = authHeader.split(" ")[1];

    const credentials = Buffer.from(base64Credentials, "base64").toString("utf-8");
    const [username, password] = credentials.split(":");

    if (username === Username && password === pwd) {
        return next();
    }

    return res.status(401).json({ message: "Invalid credentials" });
};