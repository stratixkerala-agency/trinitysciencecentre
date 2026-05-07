"use server";

import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  course: z.string().min(1, "Please select a course"),
  message: z.string().min(5, "Message must be at least 5 characters"),
});

export async function submitEnquiry(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    course: formData.get("course"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate server delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // In a real app, you would send an email or save to DB here
  console.log("Enquiry received:", validatedFields.data);

  return {
    success: true,
    message: "Thank you! Your enquiry has been submitted successfully.",
  };
}
