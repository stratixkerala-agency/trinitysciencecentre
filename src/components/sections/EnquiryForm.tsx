"use client";

import { useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ClayButton } from "@/components/clay/ClayButton";
import { submitEnquiry } from "@/actions/enquiry";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  course: z.string().min(1, "Please select a course"),
  message: z.string().min(5, "Message must be at least 5 characters"),
});

type FormData = z.infer<typeof schema>;

export const EnquiryForm = () => {
  const [state, formAction, isPending] = useActionState(submitEnquiry, null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));
    
    // Call the server action via formAction
    formAction(formData);
  };

  // Handle success/error feedback
  if (state?.success) {
    toast.success(state.message);
    reset();
    // We can't easily reset state from useActionState here without a wrapper, 
    // but in a real app we'd redirect or show a success state.
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-clay-muted ml-4 uppercase tracking-wider">Full Name</label>
          <input
            {...register("name")}
            placeholder="John Doe"
            className={cn(
              "w-full h-16 rounded-2xl bg-[#EFEBF5] px-6 text-clay-foreground text-lg shadow-clayPressed focus:bg-white focus:ring-4 focus:ring-clay-accent/20 transition-all duration-200 outline-none",
              errors.name && "ring-2 ring-clay-accent-alt/50"
            )}
          />
          {errors.name && <p className="text-xs text-clay-accent-alt font-bold ml-4">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-clay-muted ml-4 uppercase tracking-wider">Email Address</label>
          <input
            {...register("email")}
            type="email"
            placeholder="john@example.com"
            className={cn(
              "w-full h-16 rounded-2xl bg-[#EFEBF5] px-6 text-clay-foreground text-lg shadow-clayPressed focus:bg-white focus:ring-4 focus:ring-clay-accent/20 transition-all duration-200 outline-none",
              errors.email && "ring-2 ring-clay-accent-alt/50"
            )}
          />
          {errors.email && <p className="text-xs text-clay-accent-alt font-bold ml-4">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-clay-muted ml-4 uppercase tracking-wider">Phone Number</label>
          <input
            {...register("phone")}
            placeholder="+91 98765 43210"
            className={cn(
              "w-full h-16 rounded-2xl bg-[#EFEBF5] px-6 text-clay-foreground text-lg shadow-clayPressed focus:bg-white focus:ring-4 focus:ring-clay-accent/20 transition-all duration-200 outline-none",
              errors.phone && "ring-2 ring-clay-accent-alt/50"
            )}
          />
          {errors.phone && <p className="text-xs text-clay-accent-alt font-bold ml-4">{errors.phone.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-clay-muted ml-4 uppercase tracking-wider">Interested Course</label>
          <select
            {...register("course")}
            className={cn(
              "w-full h-16 rounded-2xl bg-[#EFEBF5] px-6 text-clay-foreground text-lg shadow-clayPressed focus:bg-white focus:ring-4 focus:ring-clay-accent/20 transition-all duration-200 outline-none appearance-none",
              errors.course && "ring-2 ring-clay-accent-alt/50"
            )}
          >
            <option value="">Select a course</option>
            <option value="sslc">SSLC Coaching</option>
            <option value="plus-one">Plus One Science/Commerce</option>
            <option value="plus-two">Plus Two Science/Commerce</option>
            <option value="neet">NEET Entrance</option>
            <option value="jee">JEE Entrance</option>
            <option value="crash">Revision / Crash Course</option>
          </select>
          {errors.course && <p className="text-xs text-clay-accent-alt font-bold ml-4">{errors.course.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-clay-muted ml-4 uppercase tracking-wider">Message</label>
        <textarea
          {...register("message")}
          placeholder="How can we help you?"
          rows={4}
          className={cn(
            "w-full rounded-2xl bg-[#EFEBF5] p-6 text-clay-foreground text-lg shadow-clayPressed focus:bg-white focus:ring-4 focus:ring-clay-accent/20 transition-all duration-200 outline-none resize-none",
            errors.message && "ring-2 ring-clay-accent-alt/50"
          )}
        />
        {errors.message && <p className="text-xs text-clay-accent-alt font-bold ml-4">{errors.message.message}</p>}
      </div>

      <ClayButton
        type="submit"
        disabled={isPending}
        className="w-full"
        size="lg"
      >
        {isPending ? "Sending..." : "Submit Enquiry"}
      </ClayButton>
    </form>
  );
};
