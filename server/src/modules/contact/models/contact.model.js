import { z } from "zod";

export const ContactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(8, "Phone is required"),
  subject: z.string().min(2),
  service: z.string().min(2),
  message: z.string().min(5),
  scheduledate: z.string().min(1, "Schedule date required"),
  scheduletime: z.string().min(1, "Schedule time required"),
  timezone: z.string().min(1, "Timezone required"),
});
