export type EmployeeStatus = "ACTIVE" | "INACTIVE" | "TERMINATED";

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  salary: number;
  status: EmployeeStatus;
  startDate: string; 
  endDate?: string;  
  terminatedAt?: string; 
  terminationReason?: string;
  createdAt: string; 
  updatedAt: string; 
}
