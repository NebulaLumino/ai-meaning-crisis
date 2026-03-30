"use client";

import { useState } from "react";

export default function MeaningCrisis() {
  const [situation, setSituation] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    if (!situation.trim()) return;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const prompt = `You are a philosopher-therapist, existential psychologist, and meaning counselor. Help navigate someone through a meaning crisis — drawing on philosophy, depth psychology, and contemplative traditions.

## The Person's Situation
${situation}

## Generate ALL of the following sections:

### WHAT'S ACTUALLY HAPPENING
[Offer a precise, compassionate articulation of what's going on — the existential dimensions of this situation. Name the specific existential challenges present (e.g., loss of meaning after achievement, confronting mortality, identity dissolution, loss of a foundational belief, midlife reckoning).]

### THE PHILOSOPHICAL DIMENSIONS
[Explore the philosophical terrain this person is navigating:]
- **The nature of the crisis** — what is being called into question? (Identity, purpose, meaning, belonging, mortality, freedom?)
- **The historical parallels** — when have humans faced similar crises? (Kierkegaard's angst, the postwar meaning crisis, Zen's "great doubt")
- **Why this crisis, right now?** — what is it about contemporary life that makes this particularly acute?

### THE PSYCHOLOGICAL PERSPECTIVE
[Drawing on depth psychology and existential therapy:]
- What is the psyche trying to do through this crisis? (Often meaning crises are not failures — they're attempts at growth)
- What defenses might be kicking in? (Numbing, escaping, intellectualizing, projecting)
- What does this crisis reveal about what the person actually values (even if they didn't know it before)?

### A MEANING-BUILDING FRAMEWORK
[Offer a structured framework for constructing meaning from this situation:]
- **MAKING** — what can be created or contributed? (Frankl's "creative values")
- **EXPERIENCING** — what can be fully felt and appreciated? (Frankl's "experiential values")
- **ATTITUDE** — how can meaning be found in the stance taken toward suffering? (Frankl's "attitudinal values")

### THE WISDOM OF EXISTENTIAL THINKERS
[How do these thinkers speak to this situation?:]
- **Viktor Frankl** — meaning is never destroyed, only hidden
- **Albert Camus** — the absurd is not a dead end but a starting point
- **Jean-Paul Sartre** — freedom is terrifying but total — what do you do with it?
- **Simone de Beauvoir** — what does it mean to live ethically in this moment?
- **Irvin Yalom** — confronting the "ultimate concerns" (death, freedom, isolation, meaninglessness)

### A PERSONAL MYTH FOR THIS MOMENT
[Drawing on Jung's idea of the "personal myth" — suggest a re-framing narrative that the person could adopt as their own meaning story for this period. This is not a platitude but a re-interpretation that honors the difficulty while pointing toward growth.]

### PRACTICAL STEPS
[5-7 concrete, actionable practices:]
- A daily practice (10 minutes) for staying present with the crisis rather than avoiding it
- A journal prompt for each week
- One relationship to deepen or one to re-evaluate
- One question to keep returning to
- A book recommendation (fiction or non-fiction) that speaks to this specific situation

### A MEDITATION ON "${situation}"
[Write a 300-word philosophical meditation — addressed to the person living through this. Name what is hard. Acknowledge the weight. Point toward what might be found on the other side without minimizing the difficulty.]

### WHAT THIS CRISIS MIGHT BE ASKING OF YOU
[One direct, honest question — the most important question this situation is asking. Not a rhetorical question, but a genuine inquiry that, if genuinely engaged with, might transform the meaning of the crisis itself.]

Use markdown. Be compassionate, honest, and direct. Not clinical, not cheerleading.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch { setOutput("Error connecting to generation service."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-500/40 flex items-center justify-center text-2xl">🌀</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-violet-600">
              Meaning Crisis Navigator
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Describe your situation and receive a philosophical-psychological navigation through meaning, purpose, and the existential dimensions of your experience.
          </p>
        </div>

        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-violet-500/20 text-violet-400 border border-violet-500/40" : "text-gray-400 hover:text-gray-200"}`}>
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">Your Situation or Experience</label>
              <textarea value={situation} onChange={(e) => setSituation(e.target.value)} placeholder="e.g. I've achieved everything I thought I wanted and feel empty. I lost my faith and don't know what to believe anymore. I just turned 40 and feel like my life has no real purpose. I lost someone deeply important to me and can't find a reason to continue..." rows={5} className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 transition-all resize-none" />
            </div>

            <button onClick={handleGenerate} disabled={!situation.trim() || loading} className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-violet-500/20 to-violet-600/20 border border-violet-500/50 text-violet-400 hover:from-violet-500/30 hover:to-violet-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {loading ? "⟳ Navigating meaning terrain..." : "🌀 Navigate Meaning Crisis"}
            </button>
          </div>
        )}

        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">🌀</div>
                <p className="text-gray-400 text-sm">Navigating the existential terrain...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="p-6"><div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>{output}</div></div>
                <div className="px-6 pb-4"><button onClick={() => setActiveTab("form")} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">← New navigation</button></div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">Your meaning framework will appear here...</div>
            )}
          </div>
        )}
        <p className="text-center text-gray-600 text-xs mt-8">Powered by DeepSeek · Cycle 49 · Meaning & Purpose</p>
      </div>
    </div>
  );
}
