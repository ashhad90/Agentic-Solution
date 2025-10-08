import { Plug, Database, Workflow, Cpu, Cloud } from "lucide-react";

export function PluggingAgents() {
  const integrations = [
    {
      number: 1,
      title: "We Plug Into Your CRM, Not the Other Way Around",
      description: "Salesforce, HubSpot, Pipedrive—the agent syncs with your existing stack. No migration headaches.",
      icon: Database,
    },
    {
      number: 2,
      title: "It Works With Your Dialer",
      description: "Already using Aircall, RingCentral, or another VoIP? We integrate seamlessly. No need to switch tools.",
      icon: Workflow,
    },
    {
      number: 3,
      title: "Your Data Stays Yours",
      description: "We don't own your leads, your call logs, or your pipeline. You control everything. Always.",
      icon: Cloud,
    },
    {
      number: 4,
      title: "We Handle the Heavy Lifting",
      description: "Setup, integration, training—we deploy the agent end-to-end. You just watch it run.",
      icon: Cpu,
    },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <Plug className="w-6 h-6 text-[#39FF14]" />
            <span className="text-[#39FF14] font-semibold uppercase tracking-wider">
              Seamless Integration
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            Plugging AI Agents Directly Into Your{" "}
            <span className="text-[#39FF14]">Startup's Core</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We don't ask you to change your workflow. We fit into it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className="group relative p-8 bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl hover:border-[#39FF14]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]"
            >
              <div className="flex items-start gap-6">
                {/* Number Badge */}
                <div className="flex-shrink-0 w-12 h-12 bg-[#39FF14] rounded-full flex items-center justify-center font-bold text-black text-xl shadow-[0_0_20px_rgba(57,255,20,0.5)]">
                  {integration.number}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-[#39FF14]/10 transition-colors">
                      <integration.icon className="w-6 h-6 text-[#39FF14]" />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#39FF14] transition-colors flex-1">
                      {integration.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    {integration.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
