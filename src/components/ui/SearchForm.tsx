"use client";

import { CalendarDays, Search, Send, Users } from "lucide-react";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/Button";
import type { SearchResult, TravelCategory } from "@/lib/suppliers/supplier.types";
import { cn } from "@/lib/utils";

export function SearchForm({ className }: { className?: string }) {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setLoading(true);
    setMessage("");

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
      setResults(payload.data ?? []);
      setMessage(payload.success ? "Mock supplier results are ready." : payload.error ?? "Search failed.");
    } catch {
      setResults([]);
      setMessage("Search is temporarily unavailable.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className={cn("border border-taupe bg-white p-4 shadow-2xl shadow-maroon/10", className)}>
      <div className="grid gap-3">
        <label className="flex min-h-14 items-center gap-3 border border-taupe/80 bg-ivory px-4">
          <Search className="h-5 w-5 text-burgundy" />
          <span className="sr-only">Destination</span>
          <input name="destination" className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted-brown/70" placeholder="Destination" />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex min-h-14 items-center gap-3 border border-taupe/80 bg-ivory px-4">
            <CalendarDays className="h-5 w-5 text-burgundy" />
            <span className="sr-only">Travel date</span>
            <input name="date" type="date" className="w-full bg-transparent text-sm text-charcoal outline-none" />
          </label>
          <label className="flex min-h-14 items-center gap-3 border border-taupe/80 bg-ivory px-4">
            <Users className="h-5 w-5 text-burgundy" />
            <span className="sr-only">Travelers</span>
            <input name="travelers" type="number" min="1" defaultValue="2" className="w-full bg-transparent text-sm text-charcoal outline-none" />
          </label>
        </div>
        <label className="flex min-h-14 items-center border border-taupe/80 bg-ivory px-4">
          <span className="sr-only">Category</span>
          <select name="category" className="w-full bg-transparent text-sm text-charcoal outline-none">
            <option value="package">Luxury package</option>
            <option value="excursion">Excursion</option>
            <option value="visa">Visa</option>
            <option value="cruise">Cruise</option>
            <option value="transportation">Transportation</option>
            <option value="flight">Flights</option>
          </select>
        </label>
        <Button type="submit" className="w-full" disabled={loading}>
          <Send className="h-4 w-4" /> {loading ? "Searching" : "Search"}
        </Button>
      </div>

      {message ? <p className="mt-3 text-sm font-medium text-burgundy">{message}</p> : null}
      {results.length > 0 ? (
        <div className="mt-4 grid gap-3">
          {results.slice(0, 2).map((result) => (
            <div key={result.id} className="border border-taupe bg-ivory p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">{result.category}</p>
              <h3 className="mt-1 font-serif text-2xl leading-tight text-maroon">{result.title}</h3>
              <p className="mt-2 text-sm text-muted-brown">{result.destination} - {result.currency} {result.price}</p>
            </div>
          ))}
        </div>
      ) : null}
    </form>
  );
}
