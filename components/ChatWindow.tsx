"use client";
import { useEffect, useRef, useState } from 'react';
import { profile } from '@/utils/profile';
import Image from 'next/image';
import ChatAnswer from './ChatAnswer';


// These common questions work even during a provider outage.
const suggestions = new Map([
    ["What does Ansh focus on?", "Ansh studies AI and Data Science and builds full-stack web apps. He uses data to solve problems like matching business records and planning train schedules."],
    ["What projects has Ansh built?", [
        "- **RailFlow Optimizer** — Helps rail controllers compare options during disruptions.",
        "- **Business Entity Resolution** — Matches business records across three data sources.",
        "- **Let's Bunk** — Helps students plan for 75% attendance.",
        "- **EduNeev** — Manages school attendance, assessments and certificate requests.",
    ].join("\n")],
    ["How has his work evolved?", [
        "- **2025** — Ansh led a rail scheduling team and volunteered on the Kalki Foundation website.",
        "- **Early 2026** — He worked on EduNeev, Let's Bunk and CampusBite.",
        "- **Late 2026** — He explored business record matching, practiced ML in Python and personalized this portfolio.",
    ].join("\n")],
    ["What ML experiments has he run?", [
        "- **Amazon ML** — Ansh tested how text normalization affected 50,000 known matches. Exact name agreement rose from 4.76% to 21.34% after normalization and punctuation handling.",
        "- **Classification** — He compared linear and RBF support vector machines on the Iris dataset.",
        "- **Clustering** — He explored K-means and DBSCAN.",
        "- **Reinforcement learning** — He trained a Q-learning agent in a 4×4 grid.",
    ].join("\n")],
    ["What's a tricky bug Ansh fixed?", "Ansh fixed a lab-day counting error in **Let's Bunk**. He added a test to verify that six lectures plus a lab worth two lectures count as eight."],
]);

export default function ChatWindow({ onClose }: { onClose?: () => void }) {
    const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
    const [input, setInput] = useState("");
    const [pending, setPending] = useState("");
    const [reply, setReply] = useState("");
    const [error, setError] = useState("");
    const chat = useRef<HTMLDivElement>(null);
    const request = useRef<AbortController | null>(null);
    const frame = useRef<HTMLDivElement>(null);
    const [bounds, setBounds] = useState<React.CSSProperties>({});
    const [maximized, setMaximized] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    function toggleSize() {
        setCollapsed(false);
        setMaximized(!maximized);
    }

    function startDrag(event: React.PointerEvent<HTMLElement>, resize = false) {
        const panel = frame.current;
        if (!panel?.parentElement || maximized || collapsed || event.button !== 0 ||
            (event.target as Element).closest("button")) return;
        const handle = event.currentTarget;
        const area = panel.parentElement.getBoundingClientRect();
        const box = panel.getBoundingClientRect();
        const x = box.left - area.left;
        const y = box.top - area.top;
        handle.setPointerCapture(event.pointerId);
        handle.onpointermove = move => {
            const dx = move.clientX - event.clientX;
            const dy = move.clientY - event.clientY;
            const width = resize ? Math.min(area.width - x, Math.max(300, box.width + dx)) : box.width;
            const height = resize ? Math.min(area.height - y, Math.max(240, box.height + dy)) : box.height;
            const left = resize ? x : Math.max(0, Math.min(area.width - width, x + dx));
            const top = resize ? y : Math.max(0, Math.min(area.height - height, y + dy));
            setBounds({
                width, height,
                left: `clamp(0px, ${left}px, 100% - ${width}px)`,
                top: `clamp(0px, ${top}px, 100% - ${height}px)`,
            });
        };
        handle.onlostpointercapture = () => { handle.onpointermove = null; };
    }

    useEffect(() => () => request.current?.abort(), []);

    useEffect(() => {
        if (chat.current) chat.current.scrollTop = chat.current.scrollHeight;
    }, [messages, pending, reply, error]);

    async function handleSendMessage(value: string) {
        const message = value.trim();
        if (!message || request.current) return;

        setInput("");
        setError("");
        const saveAnswer = (answer: string) => setMessages(prev => [
            ...prev, { role: "user", content: message }, { role: "assistant", content: answer },
        ]);
        const controller = new AbortController();
        request.current = controller;
        setPending(message);
        const timeout = () => controller.abort("timeout");
        let timer: number | undefined;

        try {
            const localAnswer = suggestions.get(message);
            if (localAnswer) {
                await new Promise<void>((resolve, reject) => {
                    timer = window.setTimeout(resolve, 1000 + Math.random() * 1000);
                    controller.signal.addEventListener("abort", () => reject(controller.signal.reason), { once: true });
                });
                saveAnswer(localAnswer);
                return;
            }

            timer = window.setTimeout(timeout, 25000);
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message, history: messages.slice(-8) }),
                signal: controller.signal,
            });

            if (!res.ok || !res.body) {
                setError(res.status === 429
                    ? "Too many requests. Please try again in a minute."
                    : "Chat is unavailable right now. Try again or email Ansh.");
                setInput(message);
                return;
            }

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let answer = "";
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                window.clearTimeout(timer);
                timer = window.setTimeout(timeout, 25000);
                answer += decoder.decode(value, { stream: true });
                setReply(answer);
            }
            answer += decoder.decode();
            if (!answer.trim()) throw new Error("Empty answer");
            saveAnswer(answer);
        } catch {
            if (controller.signal.reason === "timeout") {
                setError("The reply timed out. Send your question again to retry.");
            } else if (!controller.signal.aborted) {
                setError("The connection was interrupted. Please try again.");
            }
            setInput(message);
        } finally {
            window.clearTimeout(timer);
            request.current = null;
            setPending("");
            setReply("");
        }
    }

    const visibleMessages = [
        ...messages,
        ...(pending ? [{ role: "user", content: pending }] : []),
        ...(reply ? [{ role: "assistant", content: reply }] : []),
    ];

    return (
        <div
            ref={frame}
            style={{ ...(maximized ? { left: 0, top: 0, width: '100%', height: '100%' } : bounds),
                ...(collapsed && { height: 39 }) }}
            className="absolute pointer-events-auto w-[340px] max-w-full md:w-[400px] h-[500px] max-h-full flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#1c1c1e] shadow-2xl"
        >
            {/* Chat Header */}
            <div onPointerDown={startDrag} onDoubleClick={e => {
                if (!(e.target as Element).closest("button")) toggleSize();
            }} className="touch-none select-none shrink-0 cursor-grab active:cursor-grabbing flex items-center px-4 py-3 border-b border-white/[0.07] bg-[#2a2a2c] relative">
                <div className="flex gap-[7px]">
                    <button
                        onClick={onClose}
                        className="w-3 h-3 rounded-full bg-[#FF5F57] flex items-center justify-center transition-all hover:brightness-110 active:brightness-75"
                        title="Close"
                    />
                    <button title={collapsed ? "Expand" : "Collapse"} onClick={() => setCollapsed(!collapsed)} className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                    <button title={maximized ? "Restore" : "Maximize"} onClick={toggleSize} className="w-3 h-3 rounded-full bg-[#28C840]" />
                </div>
                <div className="flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
                    <Image src="/icons/askai.svg" alt="Ask Me" width={20} height={20} />
                    <span className="text-[13px] font-medium text-white/90">Ask Me</span>
                </div>
            </div>

            <div className={collapsed ? "hidden" : "flex flex-col flex-1 min-h-0"}>
            {/* Chat Messages */}
            <div ref={chat} role="log" aria-label="Conversation" className="flex-1 bg-[#1a1a1c] overflow-y-auto p-4 flex flex-col gap-3 min-h-0 scrollbar-thin scrollbar-thumb-white/20">
                {visibleMessages.length === 0 ? (
                    <div className="flex flex-col items-start gap-2 h-full">
                        <span className="text-[14px] font-medium text-white/80 mb-2">👋 Ask about Ansh’s projects, skills or experience.</span>
                        {Array.from(suggestions.keys()).map((q, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSendMessage(q)}
                                className="
                                        bg-white/[0.06]
                                        border border-white/[0.08]
                                        text-[#E5E5E7]
                                        text-sm
                                        rounded-full
                                        px-2.5 py-1
                                        transition-all duration-200
                                        hover:bg-white/[0.12]
                                        hover:border-white/[0.15]
"                            >
                                • {q}
                            </button>
                        ))}
                    </div>
                ) : (
                    visibleMessages.map((m, idx) => (
                        <div key={idx} className={`shrink-0 break-words rounded-2xl px-4 py-2 text-[13px] leading-relaxed ${m.role === 'user' ? 'max-w-[85%] whitespace-pre-wrap bg-[#0A84FF] text-white self-end rounded-br-sm' : 'max-w-[95%] bg-white/10 text-white/90 self-start rounded-bl-sm border border-white/5'}`}>
                            {m.role === 'user' ? m.content : <ChatAnswer content={m.content} />}
                        </div>
                    ))
                )}
                {error && (
                    <div role="alert" className="rounded-xl bg-white/5 px-3 py-2 text-sm text-white/80">
                        {error} <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>
                    </div>
                )}
                {pending && !reply && (
                    <div className="bg-white/10 self-start rounded-2xl rounded-bl-sm border border-white/5 px-4 py-2 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                )}
            </div>

            {/* Chat Input */}
            <div className="p-3 border-t border-white/[0.07] bg-[#1c1c1e]">
                <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(input); }} className="relative flex items-center">
                    <input
                        type="text"
                        aria-label="Message"
                        maxLength={1000}
                        readOnly={Boolean(pending)}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a message..."
                        className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-10 py-2 text-[13px] text-white placeholder-white/40 focus:outline-none focus:border-white/20 transition-colors"
                    />
                    {pending ? (
                        <button type="button" onClick={() => request.current?.abort()}
                            className="absolute right-2 rounded-full bg-white/15 px-3 py-1 text-xs text-white hover:bg-white/25">
                            Stop
                        </button>
                    ) : (
                    <button
                        type="submit"
                        aria-label="Send message"
                        disabled={!input.trim()}
                        className="absolute right-2 p-1.5 rounded-full bg-[#0A84FF] text-white disabled:opacity-50 disabled:bg-white/10 transition-colors"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                    </button>
                    )}
                </form>
            </div>
            </div>
            {!maximized && !collapsed && (
                <div title="Drag to resize" onPointerDown={e => startDrag(e, true)}
                    className="absolute bottom-0 right-0 cursor-nwse-resize touch-none p-1 text-white/50 hover:text-white">
                    <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" fill="none">
                        <path d="M1 11L11 1M6 11L11 6" />
                    </svg>
                </div>
            )}
        </div>
    );
}
