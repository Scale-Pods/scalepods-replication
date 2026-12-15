import Link from "next/link";
import type { ReactNode } from "react";

function renderFormattedLink(
  key: number,
  rawLabel: string,
  url: string,
  forceBold = false
): ReactNode {
  const isBoldInside = rawLabel.startsWith("**") && rawLabel.endsWith("**") && rawLabel.length >= 4;
  const label = isBoldInside ? rawLabel.slice(2, -2) : rawLabel;
  const bold = forceBold || isBoldInside;

  return (
    <Link
      key={key}
      href={url}
      style={{
        color: "var(--color-blue-mid)",
        textDecoration: "underline",
        fontWeight: bold ? 700 : 600,
      }}
    >
      {bold ? <strong>{label}</strong> : label}
    </Link>
  );
}

/**
 * Parses inline Markdown links (including bold-wrapped **[text](url)**),
 * **bold**, `code`, and *italic* spans into React nodes.
 */
export function parseMarkdownInline(text: string): ReactNode {
  if (!text) return text;
  const regex = /(\*\*\[.*?\]\(.*?\)\*\*|\[.*?\]\(.*?\)|\*\*.*?\*\*|`.*?`|\*.*?\*)/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (!part) return null;

    if (part.startsWith("**[") && part.includes("](") && part.endsWith(")**")) {
      const match = part.match(/^\*\*\[(.*?)\]\((.*?)\)\*\*$/);
      if (match) {
        return renderFormattedLink(index, match[1], match[2], true);
      }
    }

    if (part.startsWith("[") && part.includes("](") && part.endsWith(")")) {
      const match = part.match(/^\[(.*?)\]\((.*?)\)$/);
      if (match) {
        return renderFormattedLink(index, match[1], match[2], false);
      }
    }

    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={index} style={{ fontWeight: 700, color: "var(--color-text-bright)" }}>
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={index}
          style={{
            fontFamily: "monospace",
            fontSize: "0.88em",
            padding: "3px 8px",
            borderRadius: "6px",
            background: "rgba(var(--color-blue-mid-rgb), 0.08)",
            color: "var(--color-blue-mid)",
            border: "1px solid rgba(var(--color-blue-mid-rgb), 0.2)",
            wordBreak: "break-word",
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && !part.startsWith("**") && part.length >= 2) {
      return (
        <em key={index} style={{ fontStyle: "italic", color: "var(--color-text-body)" }}>
          {part.slice(1, -1)}
        </em>
      );
    }

    // Clean any stray ** from remaining plain text parts
    return part.replace(/\*\*/g, "");
  });
}
