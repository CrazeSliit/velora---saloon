"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { bridalEnquirySchema, type BridalEnquiryValues } from "@/lib/validation";
import { Field, Input, NativeSelect, Textarea } from "@/components/ui/form-controls";
import { Button } from "@/components/ui/button";
import { dressingStyles } from "@/data/bridal";
import { branches } from "@/data/branches";
import { ScissorsLoader } from "./BookingWidget";

export function BridalEnquiry() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BridalEnquiryValues>({
    resolver: zodResolver(bridalEnquirySchema),
    defaultValues: { name: "", phone: "", email: "", weddingDate: "", style: "", branch: "", guests: 0, message: "" },
  });

  const onSubmit = async (v: BridalEnquiryValues) => {
    await new Promise((r) => setTimeout(r, 900)); // mock submit
    toast.success("Enquiry received", { description: `Thank you ${v.name.split(" ")[0]}. Our bridal team will call you within 24 hours.` });
    reset();
  };

  const err = (k: keyof BridalEnquiryValues) => ({ "aria-invalid": !!errors[k], "aria-describedby": `bridal-${k}-error` });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 rounded-[32px] border border-line bg-surface p-7 md:grid-cols-2 md:p-10">
      <Field label="Your name" htmlFor="bridal-name" error={errors.name?.message}>
        <Input id="bridal-name" autoComplete="name" {...err("name")} {...register("name")} />
      </Field>
      <Field label="Phone" htmlFor="bridal-phone" error={errors.phone?.message}>
        <Input id="bridal-phone" type="tel" autoComplete="tel" placeholder="+94 77 123 4567" {...err("phone")} {...register("phone")} />
      </Field>
      <Field label="Email" htmlFor="bridal-email" error={errors.email?.message}>
        <Input id="bridal-email" type="email" autoComplete="email" {...err("email")} {...register("email")} />
      </Field>
      <Field label="Wedding date" htmlFor="bridal-weddingDate" error={errors.weddingDate?.message}>
        <Input id="bridal-weddingDate" type="date" {...err("weddingDate")} {...register("weddingDate")} />
      </Field>
      <Field label="Dressing style" htmlFor="bridal-style" error={errors.style?.message}>
        <NativeSelect id="bridal-style" {...err("style")} {...register("style")}>
          <option value="">Choose a style</option>
          {dressingStyles.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </NativeSelect>
      </Field>
      <Field label="Preferred branch" htmlFor="bridal-branch" error={errors.branch?.message}>
        <NativeSelect id="bridal-branch" {...err("branch")} {...register("branch")}>
          <option value="">Choose a branch</option>
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
          <option value="on-location">On location</option>
        </NativeSelect>
      </Field>
      <Field label="Bridal party (people)" htmlFor="bridal-guests" error={errors.guests?.message}>
        <Input id="bridal-guests" type="number" min={0} max={30} inputMode="numeric" {...err("guests")} {...register("guests", { valueAsNumber: true })} />
      </Field>
      <Field label="Anything else?" htmlFor="bridal-message" error={errors.message?.message} className="md:col-span-2">
        <Textarea id="bridal-message" rows={4} placeholder="Ceremony times, jewellery, inspiration…" {...err("message")} {...register("message")} />
      </Field>
      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={isSubmitting} arrow={!isSubmitting}>
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <ScissorsLoader /> Sending…
            </span>
          ) : (
            "Send enquiry"
          )}
        </Button>
      </div>
    </form>
  );
}
