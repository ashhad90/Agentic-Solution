export function TrustedBy() {
  const companies = [
    "TechCorp",
    "SalesForce Pro",
    "Digital Dynamics",
    "Growth Labs",
    "Revenue AI",
    "Scale Systems",
  ];

  return (
    <section className="py-16 border-y border-white/10 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-gray-400 uppercase tracking-widest text-sm mb-8">
          Trusted By Forward-Thinking Teams
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 bg-white/5 rounded-lg border border-white/10 hover:border-[#39FF14]/50 transition-all hover:shadow-[0_0_20px_rgba(57,255,20,0.2)] group"
            >
              <span className="text-white/60 font-semibold group-hover:text-[#39FF14] transition-colors">
                {company}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
