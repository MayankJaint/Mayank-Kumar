/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const STACK_TAGS = [
  'Python',
  'FastAPI',
  'Neo4j & Cypher',
  'PyTorch Geometric',
  'LangGraph',
  'Qdrant Vector DB',
  'MONAI 3D U-Net',
  'Flower & TenSEAL',
  'PostgreSQL',
  'Scikit-learn',
  'Streamlit',
];

export default function Marquee() {
  return (
    <section
      id="marquee-section"
      className="border-y hairline py-4 overflow-hidden bg-noir-soft"
      aria-label="Core technology stack"
    >
      <div className="marquee-track mono text-xs tracking-wider text-stone">
        <div className="flex items-center gap-8">
          {STACK_TAGS.map((tag, idx) => (
            <span key={`stack-1-${idx}`} className="flex items-center gap-8">
              <span>{tag}</span>
              <span aria-hidden="true" className="text-champagne">
                ·
              </span>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-8" aria-hidden="true">
          {STACK_TAGS.map((tag, idx) => (
            <span key={`stack-2-${idx}`} className="flex items-center gap-8">
              <span>{tag}</span>
              <span className="text-champagne">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
