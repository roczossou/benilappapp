import { useState } from "react";

const SimpleMarkdownEditor = ({ value, onChange, label, rows = 15 }) => {
  const [tab, setTab] = useState("write");

  // Simple markdown to HTML conversion
  const renderMarkdown = (text) => {
    if (!text) return "";
    let html = text
      // Headers
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-3 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-4 mb-2">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-4 mb-2">$1</h1>')
      // Bold & Italic
      .replace(/\*\*\*(.*?)\*\*\*/gim, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em>$1</em>')
      // Lists
      .replace(/^\* (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/(<li.*<\/li>)/gims, '<ul class="list-disc my-2">$1</ul>')
      // Links
      .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2" class="text-primary hover:underline" target="_blank" rel="noopener">$1</a>')
      // Code
      .replace(/```(.*?)```/gims, '<pre class="bg-[#0B1119] p-3 rounded-lg my-2 overflow-x-auto"><code>$1</code></pre>')
      .replace(/`([^`]+)`/gim, '<code class="bg-[#0B1119] px-1.5 py-0.5 rounded text-sm">$1</code>')
      // Blockquotes
      .replace(/^> (.*$)/gim, '<blockquote class="border-l-2 border-primary pl-3 my-2 text-[#7B899D]">$1</blockquote>')
      // Line breaks
      .replace(/\n/gim, '<br />');
    return html;
  };

  return (
    <div className="space-y-2">
      {label && <label className="label">{label}</label>}
      <div className="border border-[#202C3C] rounded-xl overflow-hidden bg-[#0B1119]">
        <div className="flex border-b border-[#202C3C] bg-[#0F1621]">
          <button
            type="button"
            onClick={() => setTab("write")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === "write"
                ? "text-primary border-b-2 border-primary"
                : "text-[#7B899D] hover:text-white"
            }`}
          >
            Écrire
          </button>
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === "preview"
                ? "text-primary border-b-2 border-primary"
                : "text-[#7B899D] hover:text-white"
            }`}
          >
            Aperçu
          </button>
        </div>
        <div className="p-4">
          {tab === "write" ? (
            <textarea
              value={value || ""}
              onChange={(e) => onChange(e.target.value)}
              rows={rows}
              className="input resize-none w-full min-h-[300px] font-mono text-sm"
              placeholder="# Titre\n\nContenu en **markdown**...\n\n- Liste 1\n- Liste 2\n\n[lien](https://...)"
            />
          ) : (
            <div
              className="prose prose-invert max-w-none min-h-[300px] p-4 bg-[#0B1119] rounded-lg text-[#DCE0E5]"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(value) }}
            />
          )}
        </div>
      </div>
      <p className="text-xs text-[#7B899D]">
        Markdown supporté: **gras**, *italique*, # titres, - listes, [liens](url), `code`
      </p>
    </div>
  );
};

export default SimpleMarkdownEditor;
