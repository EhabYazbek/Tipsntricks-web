"use client";

import { Mail, MessageSquare, Phone, Send, UserRound } from "lucide-react";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    setLoading(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          phone: String(formData.get("phone") ?? ""),
          category: String(formData.get("category") ?? "package"),
          message: String(formData.get("message") ?? ""),
        }),
      });
      const payload = (await response.json()) as { success: boolean; error?: string };

      if (!payload.success) {
        setError(payload.error ?? "Enquiry failed");
        return;
      }

      setSent(true);
      event.currentTarget.reset();
    } catch {
      setError("Enquiry is temporarily unavailable.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className={cn("border border-taupe bg-white p-4 shadow-2xl shadow-maroon/10", compact ? "" : "p-6")}>
      <div className="grid gap-3 lg:grid-cols-2">
        <label className="flex min-h-14 items-center gap-3 border border-taupe/80 bg-ivory px-4">
          <UserRound className="h-5 w-5 text-burgundy" />
          <span className="sr-only">Full name</span>
          <input name="name" required className="w-full bg-transparent text-sm outline-none placeholder:text-muted-brown/70" placeholder="Full name" />
        </label>
        <label className="flex min-h-14 items-center gap-3 border border-taupe/80 bg-ivory px-4">
          <Mail className="h-5 w-5 text-burgundy" />
          <span className="sr-only">Email</span>
          <input name="email" type="email" required className="w-full bg-transparent text-sm outline-none placeholder:text-muted-brown/70" placeholder="Email address" />
        </label>
        <label className="flex min-h-14 items-center gap-3 border border-taupe/80 bg-ivory px-4">
          <Phone className="h-5 w-5 text-burgundy" />
          <span className="sr-only">Phone</span>
          <input name="phone" className="w-full bg-transparent text-sm outline-none placeholder:text-muted-brown/70" placeholder="Phone / WhatsApp" />
        </label>
        <label className="flex min-h-14 items-center border border-taupe/80 bg-ivory px-4">
          <span className="sr-only">Category</span>
          <select name="category" className="w-full bg-transparent text-sm outline-none">
            <option value="package">Luxury package</option>
            <option value="excursion">Excursion</option>
            <option value="visa">Visa</option>
            <option value="cruise">Cruise</option>
            <option value="transportation">Transportation</option>
            <option value="flight">Flights</option>
          </select>
        </label>
        <label className="flex min-h-32 gap-3 border border-taupe/80 bg-ivory p-4 lg:col-span-2">
          <MessageSquare className="mt-1 h-5 w-5 text-burgundy" />
          <span className="sr-only">Message</span>
          <textarea name="message" required minLength={10} className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted-brown/70" placeholder="Tell us dates, destination, travellers and preferences." />
        </label>
        <Button type="submit" className="w-full lg:w-auto" disabled={loading}>
          <Send className="h-4 w-4" /> {loading ? "Sending" : "Send Enquiry"}
        </Button>
      </div>
      {error ? <p className="mt-3 text-sm font-medium text-burgundy">{error}</p> : null}
      {sent ? <p className="mt-3 text-sm font-medium text-burgundy">Your enquiry has been received by the mock API workflow.</p> : null}
    </form>
  );
}
