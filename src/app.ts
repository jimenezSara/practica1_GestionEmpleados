import express from "express";
import swaggerUi from "swagger-ui-express";
import { buildEmployeeRouter } from "./routes/employee.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { swaggerSpec } from "./swagger";

export function buildApp() {
  const app = express();

  app.use(express.json());

  app.get("/health", (req, res) => {
    res.status(200).json({ success: true, message: "OK" });
  });

  app.use("/api/v1", buildEmployeeRouter());
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.use(errorMiddleware);
  return app;
}
