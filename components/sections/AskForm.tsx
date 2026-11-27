"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { askSchema, type AskValues } from "@/lib/validation";
import { Field, Input, Textarea } from "@/components/ui/form-controls";
import { Button } from "@/components/ui/button";
import { ScissorsLoader } from "./BookingWidget";

export function AskForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AskValues>({ resolver: zodResolver(askSchema), defaultValues: { name: "", contact: "", question: "" } });

  const onSubmit = async (values: AskValues) => {
    await new Promise((r) => setTimeout(r, 800)); // mock submit
    toast.success("Question sent", { description: `Thanks ${values.name.split(" ")[0]}, we'll reply within one working day.` });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5 rounded-[28px] border border-line bg-surface p-7">
      <p className="font-serif text-2xl">Ask us anything</p>
      <Field label="Your name" htmlFor="ask-name" error={errors.name?.message}>
        <Input id="ask-name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="ask-name-error" {...register("name")} />
      </Field>
      <Field label="Phone or email" htmlFor="ask-contact" error={errors.contact?.message}>
        <Input id="ask-contact" autoComplete="email" aria-invalid={!!errors.contact} aria-describedby="ask-contact-error" {...register("contact")} />
      </Field>
      <Field label="Your question" htmlFor="ask-question" error={errors.question?.message}>
        <Textarea id="ask-question" rows={4} aria-invalid={!!errors.question} aria-describedby="ask-question-error" {...register("question")} />
      </Field>
      <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting}>
        {isSubmitting ? (
          <span className="inline-flex items-center gap-2">
            <ScissorsLoader /> Sending…
          </span>
        ) : (
          "Send question"
        )}
      </Button>
    </form>
  );
}
