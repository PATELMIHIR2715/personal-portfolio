"use client";

import React, { useState } from "react";
import { Terminal, Copy, Check } from "lucide-react";

export default function CodingTerminalCard() {
  const [activeTab, setActiveTab] = useState<"developer" | "rbac" | "queue">("developer");
  const [copied, setCopied] = useState(false);

  const tabs = {
    developer: {
      filename: "mihir.config.ts",
      code: `const developer: EngineerProfile = {
  name: "Mihir Patel",
  role: "Full Stack Developer",
  company: "OpenXcell",
  location: "Gandhinagar / Ahmedabad, India",
  coreStack: ["React.js", "TypeScript", "Node.js", "PostgreSQL"],
  achievements: {
    codechefRating: "1410 (2★)",
    dsaSolved: "600+ problems",
    diplomaRank: "531 state-wide (9.39 SPI)"
  },
  currentlyBuilding: "Scalable RBAC engines & Redis queues"
};`
    },
    rbac: {
      filename: "rbacEngine.ts",
      code: `export async function verifyPermission(
  userId: string,
  requiredPermission: Permission
): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { role: { include: { permissions: true } } }
  });

  return user?.role.permissions.some(p => p.key === requiredPermission) ?? false;
}`
    },
    queue: {
      filename: "backgroundQueue.ts",
      code: `import { Queue, Worker } from "bullmq";

const emailQueue = new Queue("EmailOTP", { connection: redisConfig });

export const otpWorker = new Worker("EmailOTP", async (job) => {
  const { email, otp } = job.data;
  await sendSecureOTP(email, otp);
}, { connection: redisConfig });`
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(tabs[activeTab].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-12 rounded-2xl border border-slate-800 bg-slate-950/90 shadow-2xl overflow-hidden font-mono text-xs">
      
      {/* Terminal Window Header */}
      <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        
        {/* macOS Window Controls */}
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
          <span className="ml-3 text-[11px] text-slate-400 font-mono hidden sm:inline flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-orange-500" />
            <span>patelmihir@openxcell: ~/portfolio</span>
          </span>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          {(["developer", "rbac", "queue"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-md text-[11px] transition-all ${
                activeTab === tab
                  ? "bg-orange-500 text-slate-950 font-bold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {tabs[tab].filename}
            </button>
          ))}
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 transition-colors"
          title="Copy Code"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>

      </div>

      {/* Code Display Area */}
      <div className="p-6 overflow-x-auto text-slate-200 leading-relaxed font-mono">
        <pre className="text-slate-300">
          <code>{tabs[activeTab].code}</code>
        </pre>
      </div>

      {/* Terminal Status Bar */}
      <div className="px-6 py-2.5 bg-slate-900/60 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>TypeScript 5.0 · Node 20.x · OpenXcell Production Stack</span>
        </div>
        <span className="text-orange-400 font-bold">UTF-8</span>
      </div>

    </div>
  );
}
