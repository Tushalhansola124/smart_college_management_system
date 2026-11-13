import { z } from "zod";

export const attendanceStatusEnum = z.enum([
  "PRESENT",
  "ABSENT",
  "LATE",
  "HALF_DAY",
]);

export const createAttendanceSchema = z.object({
  assignmentId: z.string().min(1, { message: "Teaching assignment is required." }),
  studentId: z.string().min(1, { message: "Student is required." }),
  attendanceDate: z.string().min(1, { message: "Attendance date is required." }),
  attendanceStatus: attendanceStatusEnum,
  remarks: z
    .string()
    .trim()
    .max(250, { message: "Remarks must not exceed 250 characters." })
    .optional(),
});

export type CreateAttendanceFormValues = z.infer<typeof createAttendanceSchema>;

export const updateAttendanceSchema = z.object({
  attendanceStatus: attendanceStatusEnum,
  remarks: z
    .string()
    .trim()
    .max(250, { message: "Remarks must not exceed 250 characters." })
    .optional(),
});

export type UpdateAttendanceFormValues = z.infer<typeof updateAttendanceSchema>;

export const dateRangeFilterSchema = z
  .object({
    fromDate: z.string().optional(),
    toDate: z.string().optional(),
  })
  .refine(
    (data) => {
      if (!data.fromDate || !data.toDate) return true;
      return new Date(data.toDate) >= new Date(data.fromDate);
    },
    { message: "To date must be after from date.", path: ["toDate"] }
  );

export type DateRangeFilterValues = z.infer<typeof dateRangeFilterSchema>;