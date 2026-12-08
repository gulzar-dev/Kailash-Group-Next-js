import { urlFor } from "@/lib/sanity";

// Minimal Portable Text renderer: paragraphs, headings, blockquote,
// bullet/numbered lists, inline marks (strong/em/code/link) and image blocks.
// Plain strings (hardcoded fallbacks) render as a single paragraph.
const renderSpan = (span, markDefs) => {
  let node = span.text || "";
  const defs = markDefs || [];
  (span.marks || []).forEach((m) => {
    if (m === "strong") node = <strong key="s">{node}</strong>;
    else if (m === "em") node = <em key="e">{node}</em>;
    else if (m === "code") node = <code key="c">{node}</code>;
    else {
      const def = defs.find((d) => d._key === m);
      if (def?._type === "link" && def.href) {
        node = (
          <a key="l" href={def.href} className="underline">
            {node}
          </a>
        );
      }
    }
  });
  return node;
};

const renderChildren = (block) =>
  (block.children || []).map((span, i) => (
    <span key={span._key || i}>{renderSpan(span, block.markDefs)}</span>
  ));

export const PortableText = ({ value }) => {
  if (typeof value === "string") return value ? <p>{value}</p> : null;
  if (!Array.isArray(value) || !value.length) return null;

  const out = [];
  let list = null;
  const flushList = () => {
    if (!list) return;
    out.push(
      list.tag === "ul" ? (
        <ul key={`list-${out.length}`} className="list-disc pl-6 space-y-1">
          {list.items}
        </ul>
      ) : (
        <ol key={`list-${out.length}`} className="list-decimal pl-6 space-y-1">
          {list.items}
        </ol>
      )
    );
    list = null;
  };

  value.forEach((block, i) => {
    if (block._type === "image") {
      flushList();
      let url = "";
      try {
        url = block.asset ? urlFor(block).width(1400).url() : "";
      } catch {}
      if (url) {
        out.push(
          <img
            key={block._key || i}
            src={url}
            alt={block.alt || ""}
            className="rounded-2xl w-full h-auto"
          />
        );
      }
      return;
    }
    if (block._type !== "block") return;
    if (block.listItem) {
      const tag = block.listItem === "number" ? "ol" : "ul";
      if (!list || list.tag !== tag) {
        flushList();
        list = { tag, items: [] };
      }
      list.items.push(<li key={block._key || i}>{renderChildren(block)}</li>);
      return;
    }
    flushList();
    const inner = renderChildren(block);
    const key = block._key || i;
    switch (block.style) {
      case "h1":
        out.push(<h1 key={key}>{inner}</h1>);
        break;
      case "h2":
        out.push(<h2 key={key}>{inner}</h2>);
        break;
      case "h3":
        out.push(<h3 key={key}>{inner}</h3>);
        break;
      case "h4":
        out.push(<h4 key={key}>{inner}</h4>);
        break;
      case "blockquote":
        out.push(
          <blockquote key={key} className="border-l-2 border-champagne pl-4 italic">
            {inner}
          </blockquote>
        );
        break;
      default:
        out.push(<p key={key}>{inner}</p>);
    }
  });
  flushList();
  return <>{out}</>;
};
