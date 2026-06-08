import { RequestHandler } from "express";
import { buildHealthResponse } from "../services/health.service";

export const getHealth: RequestHandler = (_req, res) => {
  res.json(buildHealthResponse());
};
