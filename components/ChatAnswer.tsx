import type { ReactNode } from "react";

// Keep model output as React text, including any literal HTML.
function formatText(text: string) {
    return text.split("**").map((part, index) =>
        index % 2 === 1
            ? <strong key={index} className="font-semibold text-white">{part}</strong>
            : part
    );
}

export default function ChatAnswer({ content }: { content: string }) {
    const blocks: ReactNode[] = [];
    let items: ReactNode[] = [];

    function flushList() {
        if (!items.length) return;
        blocks.push(
            <ul key={blocks.length} className="list-disc space-y-2 pl-4 marker:text-sky-300">
                {items}
            </ul>
        );
        items = [];
    }

    for (const line of content.split(/\r?\n/)) {
        const text = line.trim();
        if (!text) continue;
        const bullet = text.match(/^(?:[-*•]|\d+[.)])\s+(.+)/);
        if (bullet) {
            items.push(<li key={items.length}>{formatText(bullet[1])}</li>);
        } else {
            flushList();
            blocks.push(<p key={blocks.length}>{formatText(text)}</p>);
        }
    }
    flushList();

    return <div className="space-y-2">{blocks}</div>;
}
