"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { sendContactMessage } from "@/services/contact.service";

const contactSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});
type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });
  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    const { error } = await sendContactMessage(values);
    if (error) { setStatus("error"); setServerError(error); return; }
    setStatus("success"); reset();
  }
  return (
    <section id="contact" className="portfolio-section">
      <div className="section-shell max-w-6xl">
        <SectionHeading eyebrow="05 / Start a conversation" title="Have an idea in mind?" />
        <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <div className="hero-glass relative overflow-hidden rounded-[1.8rem] p-7 md:p-9">
            <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl"/>
            <div className="relative"><div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-200/[0.08] text-cyan-100"><MessageCircle size={24}/></div>
              <h3 className="font-display text-2xl leading-tight text-white">Let&apos;s build something meaningful.</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">Have a project, collaboration, or opportunity? Send a message and let&apos;s talk about what we can create together.</p>
              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5 text-sm text-slate-300"><Mail size={16} className="text-cyan-200"/> Direct message</div>
            </div>
          </div>
          <div className="hero-glass rounded-[1.8rem] p-6 md:p-9">
            {status === "success" ? <div className="flex min-h-[330px] flex-col items-center justify-center text-center"><div className="mb-5 grid h-16 w-16 place-items-center rounded-full border border-emerald-300/30 bg-emerald-300/[0.08] text-emerald-200"><CheckCircle2 size={30}/></div><h3 className="font-display text-xl text-white">Message sent.</h3><p className="mt-2 text-sm text-slate-400">Thanks for reaching out. I&apos;ll get back to you soon.</p></div> : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label htmlFor="name" className="mb-2 block font-mono text-[10px] uppercase tracking-[.18em] text-slate-400">Your name</label><input id="name" placeholder="John Doe" {...register("name")} className="portfolio-input"/>{errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}</div>
                  <div><label htmlFor="email" className="mb-2 block font-mono text-[10px] uppercase tracking-[.18em] text-slate-400">Email address</label><input id="email" type="email" placeholder="you@example.com" {...register("email")} className="portfolio-input"/>{errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}</div>
                </div>
                <div><label htmlFor="message" className="mb-2 block font-mono text-[10px] uppercase tracking-[.18em] text-slate-400">Tell me about it</label><textarea id="message" rows={6} placeholder="I have an idea for..." {...register("message")} className="portfolio-input resize-none"/>{errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}</div>
                {status === "error" && serverError && <p className="font-mono text-xs text-red-400">{`> error: ${serverError}`}</p>}
                <Button type="submit" disabled={isSubmitting}><Send size={16}/>{isSubmitting ? "Sending..." : "Send Message"}</Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}