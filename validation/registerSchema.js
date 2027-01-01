import { z } from "zod";

const addSchema = z.object({
  empName: z
    .string()
    .trim()
    .min(2, { message: "name should be atleast 2 char" })
    .max(15, { message: "name should be less than 15 char" }),

  empId: z.string().trim().min(1, { message: "id should be greater than 0" }),

  salary: z
    .number()
    .min(10, { message: "salary should be greater than 10000" }),

  designation: z.enum(["HR", "manager", "emp"]).default("emp"),

  phoneNumber: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, {
      message: "Please enter a valid 10-digit Indian mobile number",
    }),

  isActive: z.boolean().default(true),
});

const updateSchema = z
  .object({
    empName: addSchema.shape.empName.optional(),
    salary: addSchema.shape.empId.optional(),
    designation: addSchema.shape.designation.optional(),
  })

  .refine((d) => Object.keys(d).length > 0, {
    message: "alteast one update is require",
  });

export default { addSchema, updateSchema };
