import type { Project } from "@/lib/types";

export function ProjectCover({ cover, title }: { cover: Project["cover"]; title: string }) {
  if (cover === "research") return <ResearchCover title={title} />;
  if (cover === "rag") return <RagCover title={title} />;
  return <VisionCover title={title} />;
}

function ResearchCover({ title }: { title: string }) {
  return (
    <div className="cover cover-research" role="img" aria-label={`${title} illustration`}>
      <svg viewBox="0 0 420 520" aria-hidden="true">
        <rect width="420" height="520" fill="#dce9ff" />
        <circle cx="330" cy="70" r="46" fill="#b5f80f" />
        <rect x="48" y="78" width="210" height="280" rx="18" fill="#fff" stroke="#111" strokeWidth="6" />
        <rect x="78" y="118" width="150" height="14" rx="7" fill="#111" />
        <rect x="78" y="152" width="120" height="10" rx="5" fill="#9aa7bd" />
        <rect x="78" y="176" width="138" height="10" rx="5" fill="#9aa7bd" />
        <rect x="78" y="214" width="150" height="86" rx="12" fill="#ff3e85" />
        <circle cx="292" cy="318" r="78" fill="#fff" stroke="#111" strokeWidth="6" />
        <path d="M292 268v100M242 318h100" stroke="#111" strokeWidth="8" strokeLinecap="round" />
        <text x="48" y="430" fill="#111" fontSize="42" fontWeight="800">MCP</text>
        <text x="48" y="472" fill="#111" fontSize="22" fontWeight="700">RESEARCH AGENT</text>
      </svg>
    </div>
  );
}

function RagCover({ title }: { title: string }) {
  return (
    <div className="cover cover-rag" role="img" aria-label={`${title} illustration`}>
      <svg viewBox="0 0 420 520" aria-hidden="true">
        <rect width="420" height="520" fill="#e8f7c8" />
        <rect x="54" y="70" width="150" height="190" rx="16" fill="#fff" stroke="#111" strokeWidth="6" />
        <rect x="216" y="118" width="150" height="190" rx="16" fill="#ff90e8" stroke="#111" strokeWidth="6" />
        <rect x="86" y="108" width="86" height="10" rx="5" fill="#111" />
        <rect x="86" y="132" width="70" height="8" rx="4" fill="#9aa7bd" />
        <rect x="248" y="156" width="86" height="10" rx="5" fill="#111" />
        <rect x="248" y="180" width="70" height="8" rx="4" fill="#111" opacity=".45" />
        <circle cx="210" cy="360" r="72" fill="#b5f80f" stroke="#111" strokeWidth="6" />
        <path d="M176 360h68M210 326v68" stroke="#111" strokeWidth="8" strokeLinecap="round" />
        <text x="48" y="470" fill="#111" fontSize="34" fontWeight="800">RAG PLATFORM</text>
      </svg>
    </div>
  );
}

function VisionCover({ title }: { title: string }) {
  return (
    <div className="cover cover-vision" role="img" aria-label={`${title} illustration`}>
      <svg viewBox="0 0 420 520" aria-hidden="true">
        <rect width="420" height="520" fill="#ffe3f0" />
        <circle cx="210" cy="210" r="118" fill="#fff" stroke="#111" strokeWidth="8" />
        <circle cx="210" cy="210" r="62" fill="#b5f80f" stroke="#111" strokeWidth="8" />
        <circle cx="210" cy="210" r="24" fill="#111" />
        <path d="M70 360c40-46 92-70 140-70s100 24 140 70" fill="none" stroke="#111" strokeWidth="8" />
        <text x="54" y="450" fill="#111" fontSize="30" fontWeight="800">EYE DISEASE</text>
        <text x="54" y="486" fill="#111" fontSize="22" fontWeight="700">CLASSIFICATION</text>
      </svg>
    </div>
  );
}
