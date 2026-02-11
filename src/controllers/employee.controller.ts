import { Request, Response } from "express";
import { EmployeeService } from "../services/employee.service";

export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  createEmployee = (req: Request, res: Response) => {
    const employee = this.employeeService.createEmployee(req.body);
    res.status(201).json({ success: true, message: "Employee created successfully.", data: employee });
  };

  getEmployeeById = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ success: false, error: { message: "id must be a valid integer.", statusCode: 400 } });
      return;
    }

    const employee = this.employeeService.getEmployeeById(id);
    res.status(200).json({ success: true, message: "Employee retrieved successfully.", data: employee });
  };

  updateEmployeeStatus = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ success: false, error: { message: "id must be a valid integer.", statusCode: 400 } });
      return;
    }

    const employee = this.employeeService.updateEmployeeStatus(id, req.body);
    res.status(200).json({ success: true, message: "Employee status updated successfully.", data: employee });
  };

  terminateContract = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ success: false, error: { message: "id must be a valid integer.", statusCode: 400 } });
      return;
    }

    const employee = this.employeeService.terminateContract(id, req.body);
    res.status(200).json({ success: true, message: "Employee contract terminated successfully.", data: employee });
  };
}
