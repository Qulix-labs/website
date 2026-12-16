"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  answer, beginLead, HOME_CHIPS, leadPayload, leadStep,
  type Action, type Chip, type Knowledge, type LeadState, type Part, type Reply,
} from "@/lib/concierge-brain";
import "./concierge.css";

type Item =
  | { id: number; role: "me"; text: string }
  | { id: number; role: "bot"; part: Part; stream?: boolean };

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, reducedMotion() ? 0 : ms));

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((p, i) => (p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}
    </>
  );
}

function Streamed({ text, onTick }: { text: string; onTick: () => void }) {
  const words = useMemo(() => text.split(/(\s+)/), [text]);
  const [n, setN] = useState(reducedMotion() ? words.length : 0);
  useEffect(() => {
    if (n >= words.length) return;
    const id = setTimeout(() => { setN((v) => v + 1); onTick(); }, words[n]?.trim() ? 20 : 0);
    return () => clearTimeout(id);
  }, [n, words, onTick]);
  return <Rich text={words.slice(0, n).join("")} />;
}

function QxMark({ id }: { id: string }) {
  return (
    <svg viewBox="4 6 112 112" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1="14" y1="16" x2="106" y2="108">
          <stop offset="0" stopColor="#E8D0A3" /><stop offset=".55" stopColor="#C5A059" /><stop offset="1" stopColor="#A98A45" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="square" stroke={`url(#${id}-g)`} strokeWidth="6">
        <circle cx="44" cy="46" r="30" /><path d="M99 63L61 101" />
        <path d="M61 63L99 101" stroke="#0b0b0b" strokeWidth="18" /><path d="M61 63L99 101" />
      </g>
      <circle cx="99" cy="63" r="4" fill="#6FE3D2" /><circle cx="99" cy="101" r="4" fill="#6FE3D2" />
    </svg>
  );
}

export function Concierge({ kb }: { kb: Knowledge }) {
  const uid = useId().replace(/:/g, "");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [tip, setTip] = useState(false);
  const [items, setItems] = useState<Item[]>([]);
  const [chips, setChips] = useState<Chip[]>([]);
  const [typing, setTyping] = useState(false);
  const [value, setValue] = useState("");
  const [sending, setSending] = useState(false);
  const flow = useRef<LeadState | null>(null);
  const [confirm, setConfirm] = useState<LeadState | null>(null);
  const seq = useRef(0);
  const queue = useRef<Promise<void>>(Promise.resolve());
  const nextId = useRef(1);
  const greeted = useRef(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launchRef = useRef<HTMLButtonElement>(null);

  const toEnd = useCallback(() => { const el = logRef.current; if (el) el.scrollTop = el.scrollHeight; }, []);
  useEffect(toEnd, [items, typing, toEnd]);

  /** Show a reply one part at a time, with a typing pause, then reveal the follow-up chips. */
  const play = useCallback((reply: Reply) => {
    const mine = ++seq.current;
    queue.current = queue.current.then(async () => {
      if (mine !== seq.current && reply.parts.length === 0) return;
      setChips([]);
      for (const part of reply.parts) {
        if (mine !== seq.current) return;
        setTyping(true);
        await wait(part.type === "text" ? 380 + Math.min(part.text.length * 7, 700) : 300);
        setTyping(false);
        setItems((xs) => [...xs, { id: nextId.current++, role: "bot", part, stream: part.type === "text" }]);
        if (part.type === "text" && !reducedMotion()) await wait(Math.min(part.text.split(" ").length * 22, 1400));
      }
      if (mine === seq.current) setChips(reply.chips);
    });
  }, []);

  const greet = useCallback(() => {
    greeted.current = true;
    play({
      parts: [
        { type: "text", text: `Hello, I'm the **Qulix Concierge**.` },
        { type: "text", text: "I can explain what we do, show how we work with clients, or take a few details so the team can follow up. Everything I tell you comes from this site, and I won't guess." },
      ],
      chips: HOME_CHIPS,
    });
  }, [play]);

  const openChat = useCallback(() => {
    setOpen(true); setTip(false);
    try { sessionStorage.setItem("qulix-chat-tip", "1"); } catch { /* storage may be blocked */ }
    if (!greeted.current) greet();
    setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 450);
  }, [greet]);
  const closeChat = useCallback(() => { setOpen(false); launchRef.current?.focus({ preventScroll: true }); }, []);

  const startLead = useCallback((interest?: string) => {
    const { state, reply } = beginLead(kb, interest);
    flow.current = state; setConfirm(null);
    if (!open) openChat();
    play(reply);
  }, [kb, open, openChat, play]);

  const ask = useCallback((raw: string) => {
    const text = raw.trim(); if (!text || sending) return;
    const shown = text === "start" ? "Start an AI audit" : text === "services" ? "What do you offer?" : text === "approach" ? "How do you work?" : text === "industries" ? "Who do you help?" : text;
    setItems((xs) => [...xs, { id: nextId.current++, role: "me", text: shown }]);
    setValue("");
    if (flow.current) {
      const { state, reply } = leadStep(flow.current, text, kb);
      flow.current = state;
      if (state?.stage === "confirm") { setConfirm(state); setChips([]); return; }
      if (!state) setConfirm(null);
      return play(reply);
    }
    if (text === "cancel") return play({ parts: [{ type: "text", text: "Okay. What else can I help with?" }], chips: HOME_CHIPS });
    const reply = answer(text, kb);
    if (reply.startLead) return startLead(reply.startLead.interest);
    play(reply);
  }, [kb, play, sending, startLead]);

  const submitLead = useCallback(async () => {
    if (!confirm || sending) return;
    setSending(true);
    const payload = leadPayload(confirm.lead);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (res.ok) {
        flow.current = null; setConfirm(null);
        play({ parts: [{ type: "text", text: `Sent. The team will reply to **${payload.email}**. Meanwhile, is there anything else I can show you?` }], chips: HOME_CHIPS });
      } else {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        const mail = kb.contactEmail ? ` You can also email ${kb.contactEmail} directly.` : "";
        play({ parts: [{ type: "text", text: `${j.error ?? "I couldn't send that just now."}${mail}` }], chips: [{ label: "Try again", q: "retry" }] });
        setConfirm(null); flow.current = { stage: "details", lead: confirm.lead };
        setChips([{ label: "Try again", q: "retry" }]);
      }
    } catch {
      play({ parts: [{ type: "text", text: "I couldn't reach the server. Please check your connection and try again." }], chips: [] });
    } finally { setSending(false); }
  }, [confirm, kb.contactEmail, play, sending]);

  // "Try again" after a failed send re-enters the last step, so the same details can be re-confirmed.
  const onChip = (c: Chip) => {
    if (c.q === "retry" && flow.current) { setItems((xs) => [...xs, { id: nextId.current++, role: "me", text: "Try again" }]); flow.current = { stage: "confirm", lead: flow.current.lead }; setConfirm(flow.current); setChips([]); return; }
    ask(c.q);
  };

  const onAction = (a: Action) => {
    if (a.kind === "ask") ask(a.q);
    else if (a.kind === "lead") startLead(a.interest);
    else if (a.href.startsWith("mailto:")) window.location.assign(a.href);
  };

  // Escape closes; the invitation appears a few seconds after the opening animation, once per session.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && open) closeChat(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeChat]);
  useEffect(() => {
    let seen = false; try { seen = !!sessionStorage.getItem("qulix-chat-tip"); } catch { /* ignore */ }
    if (seen) return;
    let show: ReturnType<typeof setTimeout> | undefined, hide: ReturnType<typeof setTimeout> | undefined;
    const poll = setInterval(() => {
      const st = document.documentElement.dataset.intro;
      if (st === "playing" || st === "leaving") return;
      clearInterval(poll);
      show = setTimeout(() => setTip(true), 6000);
      hide = setTimeout(() => setTip(false), 22000);
    }, 400);
    return () => { clearInterval(poll); clearTimeout(show); clearTimeout(hide); };
  }, []);

  const onLinkClick = () => closeChat();

  const renderPart = (it: Extract<Item, { role: "bot" }>) => {
    const p = it.part;
    if (p.type === "text") return <div key={it.id} className="qc-msg bot">{it.stream ? <Streamed text={p.text} onTick={toEnd} /> : <Rich text={p.text} />}</div>;
    if (p.type === "steps") {
      return (
        <div key={it.id} className="qc-steps">
          {p.steps.map((s, i) => (
            <div key={s.title}><span className="n" style={{ ["--i" as string]: i }} /><div><b>{s.title}</b><small>{s.body}</small></div></div>
          ))}
        </div>
      );
    }
    return (
      <div key={it.id} className="qc-card">
        {p.kicker && <div className="k">{p.kicker}</div>}
        <h4>{p.title}</h4>
        {p.text && <p>{p.text}</p>}
        {p.items && p.items.length > 0 && <ul>{p.items.map((t) => <li key={t}>{t}</li>)}</ul>}
        {p.actions && p.actions.length > 0 && (
          <div className="row">
            {p.actions.map((a) =>
              a.kind === "link" && !a.href.startsWith("mailto:") ? (
                <Link key={a.label} href={a.href} className={`qc-btn${a.primary ? " primary" : ""}`} onClick={onLinkClick}>{a.label}</Link>
              ) : (
                <button key={a.label} type="button" className={`qc-btn${"primary" in a && a.primary ? " primary" : ""}`} onClick={() => onAction(a)}>{a.label}</button>
              ),
            )}
          </div>
        )}
      </div>
    );
  };

  // The assistant stays out of the way on the contact page, where the full form already lives.
  if (pathname === "/contact") return null;

  const lead = confirm?.lead;
  return (
    <div className={`qc${open ? " open" : ""}`}>
      <button ref={launchRef} type="button" className="qc-launch" aria-label="Open Qulix Concierge chat" aria-expanded={open} aria-controls="qc-panel" onClick={openChat}>
        <QxMark id={`${uid}-l`} /><span className="qc-dot" />
      </button>
      <div className={`qc-tip${tip && !open ? " show" : ""}`} role="status" aria-hidden={!tip || open}>
        <b>Ask me anything.</b><br />About our services, or how AI could fit your business.
        <button type="button" aria-label="Dismiss" tabIndex={tip ? 0 : -1} onClick={() => { setTip(false); try { sessionStorage.setItem("qulix-chat-tip", "1"); } catch { /* ignore */ } }}>×</button>
      </div>
      <section id="qc-panel" className="qc-panel" role="dialog" aria-label="Qulix Concierge" aria-modal="false" aria-hidden={!open} inert={!open}>
        <header className="qc-head">
          <div className="qc-avatar"><QxMark id={`${uid}-a`} /></div>
          <div><div className="qc-title">Qulix Concierge</div><div className="qc-sub">Online · Guided assistant</div></div>
          <div className="qc-head-btns">
            <button type="button" className="qc-icon" aria-label="Start over" title="Start over" onClick={() => { seq.current++; queue.current = Promise.resolve(); flow.current = null; setConfirm(null); setItems([]); setChips([]); setTyping(false); greet(); }}>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 10a6 6 0 1 0 2-4.5M4 3v4h4" strokeLinecap="square" /></svg>
            </button>
            <button type="button" className="qc-icon" aria-label="Close chat" onClick={closeChat}>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4l12 12M16 4L4 16" strokeLinecap="square" /></svg>
            </button>
          </div>
        </header>
        <div ref={logRef} className="qc-log" role="log" aria-live="polite" aria-relevant="additions">
          {items.map((it) => it.role === "me" ? <div key={it.id} className="qc-msg me">{it.text}</div> : renderPart(it))}
          {typing && <div className="qc-typing" aria-hidden="true"><i /><i /><i /></div>}
          {confirm && lead && (
            <div className="qc-card">
              <div className="k">Your request</div>
              <h4>{lead.name}</h4>
              <p>{lead.email}{lead.company ? ` · ${lead.company}` : ""}</p>
              <ul>
                <li>Interested in: {lead.interestLabel}</li>
                <li>{kb.orgSizes.find((o) => o.value === lead.orgSize)?.label}</li>
                {lead.details && <li>{lead.details}</li>}
              </ul>
              <div className="row">
                <button type="button" className="qc-btn primary" disabled={sending} onClick={submitLead}>{sending ? "Sending…" : "Send to the team"}</button>
                <button type="button" className="qc-btn" disabled={sending} onClick={() => startLead()}>Start over</button>
              </div>
              <p className="qc-fine">Sent only when you press the button. We use your details to reply to this request.</p>
            </div>
          )}
        </div>
        <div className="qc-chips">
          {chips.map((c, i) => <button key={c.label} type="button" className="qc-chip" style={{ ["--i" as string]: i }} onClick={() => onChip(c)}>{c.label}</button>)}
        </div>
        <form className="qc-form" autoComplete="off" onSubmit={(e) => { e.preventDefault(); ask(value); }}>
          <input ref={inputRef} className="qc-input" type="text" maxLength={500} placeholder="Type your question…" aria-label="Your message" value={value} onChange={(e) => setValue(e.target.value)} />
          <button className="qc-send" type="submit" aria-label="Send"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 10h13M11 4l6 6-6 6" strokeLinecap="square" /></svg></button>
        </form>
        <p className="qc-foot">Guided assistant. A person follows up on anything you send to the team.</p>
      </section>
    </div>
  );
}
