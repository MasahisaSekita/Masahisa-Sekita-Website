export default function DiggerRickPreview() {
  return (
    <div className="w-full bg-[#1C1917] rounded-xl overflow-hidden border border-[#3E3835] shadow-lg text-stone-200 text-xs font-mono select-none">
      {/* Top window bar */}
      <div className="bg-[#262220] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#3E3835]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E06C75]/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E5C07B]/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#98C379]/80 inline-block" />
          <a
            href="https://digger-rick.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-2.5 py-0.5 rounded bg-[#181615] hover:bg-[#2E2A27] text-[#D6D3D1] text-[11px] border border-[#332D2A] transition flex items-center gap-1.5"
          >
            <span className="text-[#98C379]">●</span>
            <span>digger-rick.vercel.app</span>
          </a>
        </div>
        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#E5C07B]/10 text-[#E5C07B] border border-[#E5C07B]/20">
          AWS Lambda SnapStart
        </span>
      </div>

      {/* Body: Canvas Game HUD + Serverless AWS / Anti-Cheat Telemetry */}
      <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 bg-[#141211]">
        {/* Left: 60 FPS HTML5 Canvas Game Simulation */}
        <div className="md:col-span-6 bg-[#1C1917] p-3.5 rounded-lg border border-[#2F2B28] flex flex-col justify-between">
          <div>
            <div className="text-[10px] text-[#78716C] uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>HTML5 Canvas // 60 FPS</span>
              <span className="text-[#98C379]">DEPTH: 142m</span>
            </div>

            {/* Stylized Underground Grid */}
            <div className="grid grid-cols-6 gap-1 p-2 rounded bg-[#12100F] border border-[#292421] mb-3 text-[10px] text-center">
              <div className="h-6 rounded bg-[#3B2E26] border border-[#524034] flex items-center justify-center text-[#A8A29E]">▓</div>
              <div className="h-6 rounded bg-[#181513] border border-[#292421] flex items-center justify-center text-[#E5C07B]">◆</div>
              <div className="h-6 rounded bg-[#3B2E26] border border-[#524034] flex items-center justify-center text-[#A8A29E]">▓</div>
              <div className="h-6 rounded bg-[#3B2E26] border border-[#524034] flex items-center justify-center text-[#A8A29E]">▓</div>
              <div className="h-6 rounded bg-[#2B333C] border border-[#42505F] flex items-center justify-center text-[#61AFEF]">◇</div>
              <div className="h-6 rounded bg-[#3B2E26] border border-[#524034] flex items-center justify-center text-[#A8A29E]">▓</div>

              <div className="h-6 rounded bg-[#3B2E26] border border-[#524034] flex items-center justify-center text-[#A8A29E]">▓</div>
              <div className="h-6 rounded bg-[#E52E1E]/20 border border-[#E52E1E]/50 flex items-center justify-center text-[#E52E1E] font-bold">⛏</div>
              <div className="h-6 rounded bg-[#181513] border border-[#292421] flex items-center justify-center text-[#78716C]">·</div>
              <div className="h-6 rounded bg-[#3B2E26] border border-[#524034] flex items-center justify-center text-[#A8A29E]">▓</div>
              <div className="h-6 rounded bg-[#3B2E26] border border-[#524034] flex items-center justify-center text-[#A8A29E]">▓</div>
              <div className="h-6 rounded bg-[#423228] border border-[#5E483A] flex items-center justify-center text-[#E5C07B]">★</div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#2F2B28] flex items-center justify-between text-[10px] text-[#A8A29E]">
            <span>React + TypeScript + Web Audio</span>
            <span className="text-[#98C379]">Idempotent Guest Save</span>
          </div>
        </div>

        {/* Right: Serverless Architecture & Anti-Cheat Pipeline */}
        <div className="md:col-span-6 bg-[#1C1917] p-3.5 rounded-lg border border-[#2F2B28] flex flex-col justify-between space-y-2.5">
          <div className="text-[10px] text-[#78716C] uppercase tracking-wider flex items-center justify-between">
            <span>Serverless Backend</span>
            <span className="text-[#61AFEF]">Java 21 / Spring Boot 3.4</span>
          </div>

          <div className="space-y-1.5 text-[10px]">
            <div className="bg-[#161412] px-2.5 py-1.5 rounded border border-[#2B2724] flex items-center justify-between">
              <span className="text-stone-300">API GW v2 → Lambda SnapStart</span>
              <span className="text-[#98C379]">Keep-Warm</span>
            </div>
            <div className="bg-[#161412] px-2.5 py-1.5 rounded border border-[#2B2724] flex items-center justify-between">
              <span className="text-stone-300">DynamoDB Single-Table (PK/SK)</span>
              <span className="text-[#E5C07B]">GSI1 Boards</span>
            </div>
            <div className="bg-[#161412] px-2.5 py-1.5 rounded border border-[#2B2724] flex items-center justify-between">
              <span className="text-stone-300">POST /runs/start Wall-Clock Sign</span>
              <span className="text-[#61AFEF]">Anti-Cheat</span>
            </div>
          </div>

          <div className="pt-2 border-t border-[#2F2B28] flex items-center justify-between text-[10px] text-[#A8A29E]">
            <span>Terraform IaC ($1 AWS Budget)</span>
            <span className="text-[#98C379]">70 CI Tests Passing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
