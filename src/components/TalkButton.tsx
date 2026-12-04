"use client";
import { AudioLines } from "lucide-react";
import { Magnetic } from "./motion";
import { openCall } from "@/lib/call";

// "Talk to Larkspur": opens the live call with our AI agent.
export function TalkButton({ label = "Talk to Larkspur", variant = "primary", size = "md" }:
  { label?: string; variant?: "primary" | "ghost" | "dark" | "flare"; size?: "md" | "lg" }) {
  return (
    <Magnetic variant={variant} size={size} onClick={openCall}>
      <AudioLines className="size-5" aria-hidden="true" />{label}
    </Magnetic>
  );
}
