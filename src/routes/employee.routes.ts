import { Router } from "express";
import { EmployeeController } from "../controllers/employee.controller";
import { EmployeeService } from "../services/employee.service";

export function buildEmployeeRouter(): Router {
  const router = Router();

  const service = new EmployeeService();
  const controller = new EmployeeController(service);

  router.post("/employees", controller.createEmployee);
  router.get("/employees/:id", controller.getEmployeeById);
  router.patch("/employees/:id/status", controller.updateEmployeeStatus);
  router.post("/employees/:id/terminate", controller.terminateContract);

  return router;
}
