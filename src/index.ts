import express, { Request, Response } from "express";

const app = express();

app.get("/health_check", (req: Request, res: Response) => {
  res.status(200).json({ date: new Date() });
});

app.listen(process.env.PORT || 3000);
