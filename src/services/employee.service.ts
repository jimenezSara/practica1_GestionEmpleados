import { Employee, EmployeeStatus } from "../domain/employee.types";
import {
  assertMin,
  assertRange,
  createValidationError,
  isValidEmail,
  isValidIsoDate,
  requireNumber,
  requireString
} from "../validators/employee.validators";

type CreateEmployeeInput = {
  id: unknown;
  firstName: unknown;
  lastName: unknown;
  email: unknown;
  age: unknown;
  salary: unknown;
  startDate: unknown;
  endDate?: unknown;
};

type UpdateStatusInput = {
  status: unknown;
};

type TerminateInput = {
  reason: unknown;
};

const employees = new Map<number, Employee>();

export class EmployeeService {
  createEmployee(input: CreateEmployeeInput): Employee {
    const id = requireNumber(input.id, "id");
    if (!Number.isInteger(id) || id <= 0) {
      throw createValidationError("id must be a positive integer.");
    }

    if (employees.has(id)) {
      throw createValidationError("An employee with this id already exists.");
    }

    const firstName = requireString(input.firstName, "firstName");
    const lastName = requireString(input.lastName, "lastName");

    const email = requireString(input.email, "email").toLowerCase();
    if (!isValidEmail(email)) {
      throw createValidationError("email must be a valid email address.");
    }

    for (const e of employees.values()) {
      if (e.email === email) {
        throw createValidationError("An employee with this email already exists.");
      }
    }

    const age = requireNumber(input.age, "age");
    assertRange(age, "age", 18, 80);

    const salary = requireNumber(input.salary, "salary");
    assertMin(salary, "salary", 0);
    assertRange(salary, "salary", 0, 1_000_000_000);

    const startDate = requireString(input.startDate, "startDate");
    if (!isValidIsoDate(startDate)) {
      throw createValidationError("startDate must be a valid ISO date (YYYY-MM-DD).");
    }

    let endDate: string | undefined;
    if (input.endDate !== undefined) {
      endDate = requireString(input.endDate, "endDate");
      if (!isValidIsoDate(endDate)) {
        throw createValidationError("endDate must be a valid ISO date (YYYY-MM-DD).");
      }
      if (new Date(endDate).getTime() < new Date(startDate).getTime()) {
        throw createValidationError("endDate cannot be earlier than startDate.");
      }
    }

    const now = new Date().toISOString();

    const employee: Employee = {
      id,
      firstName,
      lastName,
      email,
      age,
      salary,
      status: "ACTIVE",
      startDate,
      endDate,
      createdAt: now,
      updatedAt: now
    };

    employees.set(id, employee);
    return employee;
  }

  getEmployeeById(id: number): Employee {
    const employee = employees.get(id);
    if (!employee) {
      const err = new Error("Employee not found.");
      (err as any).statusCode = 404;
      (err as any).isOperational = true;
      throw err;
    }
    return employee;
  }

  updateEmployeeStatus(id: number, input: UpdateStatusInput): Employee {
    const employee = this.getEmployeeById(id);

    if (employee.status === "TERMINATED") {
      throw createValidationError("Cannot change status of a terminated employee.");
    }

    const statusRaw = requireString(input.status, "status").toUpperCase();
    const allowed: EmployeeStatus[] = ["ACTIVE", "INACTIVE"];
    if (!allowed.includes(statusRaw as EmployeeStatus)) {
      throw createValidationError("status must be either ACTIVE or INACTIVE.");
    }

    const updated: Employee = {
      ...employee,
      status: statusRaw as EmployeeStatus,
      updatedAt: new Date().toISOString()
    };

    employees.set(id, updated);
    return updated;
  }

  terminateContract(id: number, input: TerminateInput): Employee {
    const employee = this.getEmployeeById(id);

    if (employee.status === "TERMINATED") {
      throw createValidationError("Employee contract is already terminated.");
    }

    const reason = requireString(input.reason, "reason");

    const updated: Employee = {
      ...employee,
      status: "TERMINATED",
      terminatedAt: new Date().toISOString(),
      terminationReason: reason,
      updatedAt: new Date().toISOString()
    };

    employees.set(id, updated);
    return updated;
  }
}
