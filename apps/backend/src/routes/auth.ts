import express, { Router } from "express";
import jwt from "jsonwebtoken";

const authRouter: Router = express.Router();

authRouter.post("/sign-up", (res, req) => {
    
});

authRouter.post("/sign-in", (res, req) => {});

export default authRouter;
