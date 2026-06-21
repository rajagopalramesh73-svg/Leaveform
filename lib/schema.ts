import { z } from "zod";

export const leaveSchema = z.object({
  employeeName:   z.string().min(1, "Employee name required"),
  employeeId:     z.string().min(1, "Employee ID required"),
  leaveFrom:      z.string().min(1, "Leave start date required"),
  leaveTo:        z.string().min(1, "Leave end date required"),
  workingDays:    z.number().int().positive("Must be at least 1"),
  managerEmail:   z.string().email("Valid manager email required"),
  hrManagerEmail: z.string().email("Valid HR manager email required"),
  reason:         z.string().optional(),
});

export type LeaveInput = z.infer<typeof leaveSchema>;
