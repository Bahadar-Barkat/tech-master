"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { ProductSearchResult } from "@/lib/search";

export function SiteSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [results, setResults] = useState<ProductSearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      setOpen(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/products/search?q=${encodeURIComponent(q)}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setResults(data.results || []);
        setOpen(true);
      } catch {
        if (!controller.signal.aborted) {
          setResults([]);
          setOpen(true);
        }
      }
    }, 180);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    if (!expanded) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => window.clearTimeout(t);
  }, [expanded]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setExpanded(false);
        setQuery("");
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setExpanded(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function clearSearch() {
    setQuery("");
    setOpen(false);
    inputRef.current?.focus();
  }

  return (
    <div ref={wrapRef} className="relative flex items-center">
      <button
        type="button"
        className={`grid size-9 place-items-center rounded-md text-foreground hover:bg-muted sm:hidden ${
          expanded ? "hidden" : ""
        }`}
        aria-label="Open search"
        onClick={() => setExpanded(true)}
      >
        <Search className="size-4" />
      </button>

      <div
        className={`${
          expanded ? "flex" : "hidden"
        } absolute right-0 top-1/2 z-50 w-[11.5rem] -translate-y-1/2 sm:static sm:flex sm:w-auto sm:translate-y-0`}
      >
        <div className="relative w-full sm:w-44 md:w-52 lg:w-60">
          <div className="flex h-7 items-center overflow-hidden rounded-md border border-border bg-muted/40 focus-within:border-primary focus-within:bg-background focus-within:ring-1 focus-within:ring-primary sm:h-9">
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onFocus={() => {
                if (query.trim()) setOpen(true);
              }}
              placeholder="Search"
              aria-controls={listId}
              aria-expanded={open && results.length > 0}
              className="h-full w-full min-w-0 bg-transparent px-2 text-[11px] outline-none placeholder:text-muted-foreground sm:px-2.5 sm:text-sm"
            />
            {query ? (
              <button
                type="button"
                onClick={clearSearch}
                className="px-1 text-muted-foreground hover:text-foreground sm:px-1.5"
                aria-label="Clear search"
              >
                <X className="size-3 sm:size-3.5" />
              </button>
            ) : null}
            <span className="grid h-full w-7 place-items-center bg-primary text-primary-foreground sm:w-9">
              <Search className="size-3 sm:size-3.5" />
            </span>
          </div>

          {open ? (
            <div
              id={listId}
              className="absolute left-0 right-0 top-[calc(100%+0.4rem)] z-50 overflow-hidden rounded-md border border-border bg-background shadow-card"
            >
              {results.length === 0 ? (
                <p className="px-3 py-3 text-sm text-muted-foreground">No products found</p>
              ) : (
                <ul className="max-h-80 overflow-y-auto py-1">
                  {results.map((item) => (
                    <li key={`${item.type}-${item.name}-${item.image}`}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          setOpen(false);
                          setExpanded(false);
                          setQuery("");
                        }}
                        className="flex items-center gap-2.5 px-3 py-2 hover:bg-muted"
                      >
                        <span className="relative size-9 shrink-0 overflow-hidden rounded bg-muted">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="36px"
                            className="object-contain p-0.5"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-semibold sm:text-sm">
                            {item.name}
                          </span>
                          <span className="block text-[10px] text-muted-foreground">{item.type}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
