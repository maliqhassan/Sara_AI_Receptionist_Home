"use client";

// A real voice call with Larkspur's AI agent, from the browser: the Iris platform's web_demo.py over WebRTC.
// The microphone is used only after the visitor presses Start, and nothing is kept.
import { Mic, MicOff, Phone, PhoneOff } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { liveCall } from "@/lib/content";

type State = "idle" | "connecting" | "live" | "ended" | "error" | "unavailable";
const MAX_SECONDS = 8 * 60;                 // the same as SARA_DEMO_MAX_MINUTES on the platform
const SHAPE = [0.4, 0.62, 0.82, 0.95, 1, 0.95, 0.82, 0.62, 0.4];

// Only one call can run on the page at a time.
let running: { stop: (msg: string) => void } | null = null;

export default function LiveCall({ compact = false, onEnded }: { compact?: boolean; onEnded?: () => void }) {
  const [state, setState] = useState<State>("idle");
  const [status, setStatus] = useState(liveCall.idle);
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const pc = useRef<RTCPeerConnection | null>(null);
  const mic = useRef<MediaStream | null>(null);
  const ctx = useRef<AudioContext | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const timer = useRef(0), raf = useRef(0), started = useRef(0);
  const self = useRef<{ stop: (msg: string) => void }>({ stop: () => {} });

  useEffect(() => {
    if (!site.demoCallUrl) { setState("unavailable"); setStatus("Our live line opens soon. In the meantime, book a demo and we'll call you."); }
    else if (!("RTCPeerConnection" in window) || !navigator.mediaDevices?.getUserMedia) {
      setState("unavailable"); setStatus("This browser can't make calls. Try Chrome, Edge, Safari or Firefox.");
    }
  }, []);

  const stop = useCallback((text: string, next: State = "ended") => {
    clearInterval(timer.current);
    cancelAnimationFrame(raf.current);
    bars.current.forEach((b) => b && (b.style.transform = ""));
    pc.current?.close(); pc.current = null;
    mic.current?.getTracks().forEach((t) => t.stop()); mic.current = null;
    ctx.current?.close().catch(() => {}); ctx.current = null;
    if (running === self.current) running = null;
    setMuted(false); setSeconds(0);
    setState(next); setStatus(text);
    onEnded?.();
  }, [onEnded]);
  self.current.stop = stop;

  useEffect(() => () => { if (pc.current) stop("Call ended."); }, [stop]);

  const hear = (stream: MediaStream) => {
    if (audio.current) { audio.current.srcObject = stream; audio.current.play().catch(() => {}); }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = (ctx.current = new AudioContext());
    const an = c.createAnalyser();
    an.fftSize = 512;
    c.createMediaStreamSource(stream).connect(an);
    const data = new Uint8Array(an.fftSize);
    const tick = () => {
      an.getByteTimeDomainData(data);
      let peak = 0;
      for (const v of data) peak = Math.max(peak, Math.abs(v - 128));
      const level = Math.min(1, peak / 60);
      bars.current.forEach((b, i) => b && (b.style.transform = `scaleY(${0.16 + level * SHAPE[i] * (0.75 + Math.random() * 0.25)})`));
      raf.current = requestAnimationFrame(tick);
    };
    tick();
  };

  // The servers that help the browser and the agent find each other through home and office routers (STUN, and
  // a TURN relay when one is set up). The agent's server says which to use; Google's free STUN if it can't be asked.
  const iceServers = async (): Promise<RTCIceServer[]> => {
    try {
      const res = await fetch(site.demoCallUrl, { signal: AbortSignal.timeout(3000) });
      const list = (await res.json())?.iceServers;
      if (Array.isArray(list)) return list as RTCIceServer[];
    } catch { /* fall through */ }
    return [{ urls: "stun:stun.l.google.com:19302" }];
  };

  const start = async () => {
    if (running && running !== self.current) running.stop("Call moved to the other window.");
    running = self.current;
    setState("connecting"); setStatus("Asking for your microphone…");
    try {
      mic.current = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch {
      running = null;
      setState("error"); setStatus("We need your microphone to talk. Allow it in your browser, then press Start again.");
      return;
    }
    setStatus("Connecting…");
    const conn = (pc.current = new RTCPeerConnection({ iceServers: await iceServers() }));
    conn.addTransceiver(mic.current.getAudioTracks()[0], { direction: "sendrecv" });
    conn.ontrack = (e) => hear(e.streams[0] || new MediaStream([e.track]));
    let live = false;
    conn.onconnectionstatechange = () => {
      if (conn.connectionState === "connected" && !live) {
        live = true;
        started.current = Date.now();
        setState("live"); setStatus("Connected. Our agent will say hello, then just talk.");
        timer.current = window.setInterval(() => {
          const s = Math.floor((Date.now() - started.current) / 1000);
          setSeconds(s);
          if (s >= MAX_SECONDS) stop("That's the end of this call. Thanks for talking to us!");
        }, 500);
      }
      if (conn.connectionState === "failed" || conn.connectionState === "closed")
        if (pc.current === conn) stop(live ? "The call has ended." : "Couldn't connect. Please try again.", live ? "ended" : "error");
    };
    try {
      await conn.setLocalDescription(await conn.createOffer());
      await new Promise<void>((done) => {            // send the offer with all our network addresses in it
        if (conn.iceGatheringState === "complete") return done();
        conn.addEventListener("icegatheringstatechange", () => conn.iceGatheringState === "complete" && done());
        setTimeout(done, 2500);
      });
      const res = await fetch(site.demoCallUrl, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sdp: conn.localDescription!.sdp, type: "offer" }) });
      if (!res.ok) {
        const detail = (await res.json().catch(() => ({})))?.detail;
        throw new Error(typeof detail === "string" ? detail : "Our line isn't answering right now. Please try again shortly.");
      }
      await conn.setRemoteDescription(await res.json());
    } catch (e) {
      stop(e instanceof TypeError ? "Couldn't reach us. Check your connection and try again." : (e as Error).message, "error");
    }
  };

  const toggleMute = () => {
    const track = mic.current?.getAudioTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    setMuted(!track.enabled);
  };

  const active = state === "live" || state === "connecting";
  const label = active ? "End call" : state === "ended" ? "Call again" : "Start the call";

  return (
    <section data-live-call data-state={state} aria-label="Live call with Larkspur's AI agent"
      className="relative overflow-hidden rounded-3xl bg-ink-2/80 p-6 text-white ring-1 ring-white/10 backdrop-blur-xl sm:p-7">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-signal/20 blur-[80px]" />
      <header className="relative flex items-center gap-2.5 text-sm text-mist">
        <span className="relative flex size-2.5">
          {state === "live" && <span className="absolute inline-flex size-full rounded-full bg-flare animate-ping-soft" />}
          <span className={`relative inline-flex size-2.5 rounded-full ${state === "live" ? "bg-flare" : state === "unavailable" ? "bg-mist/50" : "bg-signal"}`} />
        </span>
        <span>{liveCall.title}</span>
        {state === "live" && <span className="ml-auto tabular-nums text-signal-2" aria-hidden="true">
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>}
      </header>

      <div className="relative flex flex-col items-center py-7 text-center">
        <div aria-hidden="true" className="flex h-16 items-center gap-1.5">
          {SHAPE.map((s, i) => (
            <span key={i} ref={(el) => { bars.current[i] = el; }}
              className={`block h-16 w-2 origin-center rounded-full transition-transform duration-75 ${i === 4 ? "bg-white" : "bg-signal"}
                ${state === "idle" || state === "ended" ? "animate-eq" : ""}`}
              style={{ transform: `scaleY(${0.3 + s * 0.25})`, animationDelay: `${i * 0.11}s`, animationDuration: `${1.3 + (i % 3) * 0.2}s` }} />
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-5 max-w-xs font-display text-xl leading-snug text-white">{status}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => (pc.current ? stop("You ended the call.") : start())} disabled={state === "unavailable"}
            className={`inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50
              ${active ? "bg-red-400 text-ink hover:bg-red-300" : "bg-white text-ink hover:bg-signal-2"}`}>
            {active ? <PhoneOff className="size-5" aria-hidden="true" /> : <Phone className="size-5 text-signal-deep" aria-hidden="true" />}
            {label}
          </button>
          {state === "live" && (
            <button type="button" onClick={toggleMute} aria-pressed={muted}
              className="inline-flex h-12 items-center gap-2 rounded-full px-5 font-semibold ring-1 ring-inset ring-white/25 hover:bg-white/10">
              {muted ? <MicOff className="size-5" aria-hidden="true" /> : <Mic className="size-5" aria-hidden="true" />}
              {muted ? "Unmute" : "Mute"}
            </button>
          )}
        </div>
      </div>

      {!compact && (
        <div className="relative border-t border-white/10 pt-5">
          <p className="text-sm text-mist">Try saying</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {liveCall.tries.map((t) => (
              <li key={t} className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-white/85 ring-1 ring-inset ring-white/10">“{t}”</li>
            ))}
          </ul>
        </div>
      )}
      <p className="relative mt-5 text-center text-xs text-mist">{liveCall.note}</p>
      <audio ref={audio} autoPlay />
    </section>
  );
}
