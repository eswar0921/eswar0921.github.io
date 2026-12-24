import KnowledgeGraph from '../components/ui/KnowledgeGraph';
import Reveal from '../components/ui/Reveal';

export default function KnowledgeGraphSection() {
  return (
    <section
      id="knowledge-graph"
      aria-labelledby="knowledge-graph-heading"
      className="relative bg-[#08090A] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl pb-12">
          <p className="text-xs text-[#74777C] mb-4">Connected Disciplines</p>
          <h2
            id="knowledge-graph-heading"
            className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F3F3F1]"
          >
            Interactive knowledge graph.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
            Explore how software engineering, AI/ML, data systems, cybersecurity, financial
            markets, entrepreneurship, and investment learning reinforce each other.
          </p>
        </Reveal>

        <KnowledgeGraph />
      </div>
    </section>
  );
}
