"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { contactSchema, type ContactValues } from "@/lib/validation";
import { Field, Input, NativeSelect, Textarea } from "@/components/ui/form-controls";
import { Button } from "@/components/ui/button";
import { branches } from "@/data/branches";
import { ScissorsLoader } from "./BookingWidget";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", branch: "", message: "" },
  });

  const onSubmit = async (v: ContactValues) => {
    await new Promise((r) => setTimeout(r, 800)); // mock submit
    toast.success("Message sent", { description: `Thanks ${v.name.split(" ")[0]}, the ${branches.find((b) => b.id === v.branch)?.name ?? "salon"} team will reply soon.` });
    reset();
  };

  const a = (k: keyof ContactValues) => ({ "aria-invalid": !!errors[k], "aria-describedby": `ct-${k}-error` });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 rounded-[32px] border border-line bg-surface p-7 md:grid-cols-2 md:p-10">
      <Field label="Name" htmlFor="ct-name" error={errors.name?.message}>
        <Input id="ct-name" autoComplete="name" {...a("name")} {...register("name")} />
      </Field>
      <Field label="Email" htmlFor="ct-email" error={errors.email?.message}>
        <Input id="ct-email" type="email" autoComplete="email" {...a("email")} {...register("email")} />
      </Field>
      <Field label="Phone (optional)" htmlFor="ct-phone" error={errors.phone?.message}>
        <Input id="ct-phone" type="tel" autoComplete="tel" {...a("phone")} {...register("phone")} />
      </Field>
      <Field label="Branch" htmlFor="ct-branch" error={errors.branch?.message}>
        <NativeSelect id="ct-branch" {...a("branch")} {...register("branch")}>
          <option value="">Choose a branch</option>
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field label="Message" htmlFor="ct-message" error={errors.message?.message} className="md:col-span-2">
        <Textarea id="ct-message" rows={5} {...a("message")} {...register("message")} />
      </Field>
      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={isSubmitting} arrow={!isSubmitting}>
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <ScissorsLoader /> Sending…
            </span>
          ) : (
            "Send message"
          )}
        </Button>
      </div>
    </form>
  );
}
