"use client";

import { CalendarDays, Search, Send, Users } from "lucide-react";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/Button";
import type { SearchResult, TravelCategory } from "@/lib/suppliers/supplier.types";
import { cn } from "@/lib/utils";

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!compact) {
      setSent(true);
      return;
    }

    const formData = new FormData(event.currentTarget);
    setLoading(true);

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: String(formData.get("destination") ?? ""),
          date: String(formData.get("date") ?? ""),
          travelers: Number(formData.get("travelers") ?? 2),
          category: String(formData.get("category") ?? "package") as TravelCategory,
        }),
      });
      const payload = (await response.json()) as { success: boolean; data?: SearchResult[]; error?: string };

      if (!payload.success) {
        setError(payload.error ?? "Search failed");
        setResults([]);
        return;
      }

      setResults(payload.data ?? []);
      setSent(true);
    } catch {
      setError("Search is temporarily unavailable.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className={cn("border border-taupe bg-white p-4 shadow-2xl shadow-maroon/10", compact ? "" : "p-6")}>
      <div className="grid gap-3 lg:grid-cols-[1.3fr_1fr_0.8fr_1fr_auto]">
        <label className="flex min-h-14 items-center gap-3 border border-taupe/80 bg-ivory px-4">
          <Search className="h-5 w-5 text-burgundy" />
          <span className="sr-only">Destination</span>
          <input name="destination" className="w-full bg-transparent text-sm outline-none placeholder:text-muted-brown/70" placeholder="Destination" />
        </label>
        <label className="flex min-h-14 items-center gap-3 border border-taupe/80 bg-ivory px-4">
          <CalendarDays className="h-5 w-5 text-burgundy" />
          <span className="sr-only">Travel date</span>
          <input name="date" type="date" className="w-full bg-transparent text-sm outline-none" />
        </label>
        <label className="flex min-h-14 items-center gap-3 border border-taupe/80 bg-ivory px-4">
          <Users className="h-5 w-5 text-burgundy" />
          <span className="sr-only">Travelers</span>
          <input name="travelers" type="number" min="1" defaultValue="2" className="w-full bg-transparent text-sm outline-none" placeholder="Travelers" />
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
        <Button type="submit" className="w-full lg:w-auto" disabled={loading}>
          <Send className="h-4 w-4" /> {loading ? "Searching" : compact ? "Search" : "Enquire"}
        </Button>
      </div>
      {error ? <p className="mt-3 text-sm font-medium text-burgundy">{error}</p> : null}
      {!compact && sent ? <p className="mt-3 text-sm font-medium text-burgundy">Your enquiry has been staged locally. API connection will be added later.</p> : null}
      {compact && sent ? (
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {results.length > 0 ? (
            results.map((result) => (
              <div key={result.id} className="border border-taupe bg-ivory p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">{result.category}</p>
                <h3 className="mt-2 font-serif text-2xl leading-tight text-maroon">{result.title}</h3>
                <p className="mt-2 text-sm text-muted-brown">{result.destination} · {result.duration}</p>
                <div className="mt-4 flex items-center justify-between border-t border-taupe/70 pt-4">
                  <span className="font-semibold text-charcoal">{result.currency} {result.price}</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Mock supplier</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm font-medium text-muted-brown">No mock supplier results matched this search yet.</p>
          )}
        </div>
      ) : null}
    </form>
  );
}
