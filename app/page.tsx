"use client";
import { useState } from "react";

const behaviorOptions = [
  { label: "🔍 Searched 'best [product] 2026'", value: "searched comparison keywords" },
  { label: "🛒 Added to cart, didn't buy", value: "cart abandonment detected" },
  { label: "📖 Reading reviews/specs", value: "reading detailed product specs" },
  { label: "⏱️ Visited 3 times this week", value: "repeat visitor showing high intent" },
  { label: "📍 Near a store location", value: "geolocation near physical store" },
  { label: "🚨 Came from a discount email", value: "clicked promotional email link" },
];

export default function Home() {
  const [product, setProduct] = useState("");
  const [behavior, setBehavior] = useState("");
  const [result, setResult] = useState<null | {
    moment: string;
    momentExplanation: string;
    headline: string;
    subheadline: string;
    cta: string;
    adCopy: string;
    urgencySignal: string;
  }>(null);
  const [loading, setLoading] = useState(false);

  const momentColors: Record<string, string> = {
    "I-want-to-buy": "bg-green-100 text-green-800",
    "I-want-to-know": "bg-blue-100 text-blue-800",
    "I-want-to-go": "bg-purple-100 text-purple-800",
    "I-want-to-do": "bg-orange-100 text-orange-800",
  };

  async function handleSubmit() {
    if (!product || !behavior) return alert("Fill in both fields!");
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productDescription: product, userBehavior: behavior }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      alert("Something went wrong. Check your API key.");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">⚡ Micro-Moment Marketing Engine</h1>
          <p className="text-purple-300 text-lg">AI detects user intent → rewrites your marketing copy in real time</p>
        </div>

        {/* Input Card */}
        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-6 border border-white/20">
          <label className="block text-sm font-semibold text-purple-200 mb-2">
            📦 Describe Your Product
          </label>
          <textarea
            className="w-full bg-white/5 border border-white/20 rounded-xl p-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 mb-5"
            rows={3}
            placeholder="e.g. A premium noise-cancelling headphone for remote workers priced at ₹8,999"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
          />

          <label className="block text-sm font-semibold text-purple-200 mb-2">
            🎯 Select User Behavior Signal
          </label>
          <div className="grid grid-cols-2 gap-2 mb-5">
            {behaviorOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setBehavior(opt.value)}
                className={`text-left p-3 rounded-xl border text-sm transition-all ${
                  behavior === opt.value
                    ? "bg-purple-600 border-purple-400 text-white"
                    : "bg-white/5 border-white/20 text-white/70 hover:bg-white/10"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-all text-lg"
          >
            {loading ? "⚡ Analyzing Intent..." : "⚡ Generate Personalized Copy"}
          </button>
        </div>

        {/* Result Card */}
        {result && (
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20 animate-fade-in">
            <div className="flex items-center gap-3 mb-5">
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${momentColors[result.moment] || "bg-gray-100 text-gray-800"}`}>
                {result.moment}
              </span>
              <p className="text-white/60 text-sm">{result.momentExplanation}</p>
            </div>

            <div className="space-y-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-xs text-purple-300 uppercase tracking-widest mb-1">Headline</p>
                <p className="text-2xl font-bold">{result.headline}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-xs text-purple-300 uppercase tracking-widest mb-1">Sub-headline</p>
                <p className="text-lg text-white/80">{result.subheadline}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-900/30 rounded-xl p-4 border border-green-500/20">
                  <p className="text-xs text-green-400 uppercase tracking-widest mb-1">CTA Button</p>
                  <p className="text-lg font-bold text-green-300">{result.cta}</p>
                </div>
                <div className="bg-yellow-900/30 rounded-xl p-4 border border-yellow-500/20">
                  <p className="text-xs text-yellow-400 uppercase tracking-widest mb-1">Urgency Signal</p>
                  <p className="text-lg font-bold text-yellow-300">{result.urgencySignal}</p>
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-xs text-purple-300 uppercase tracking-widest mb-1">Ad Copy</p>
                <p className="text-white/80">{result.adCopy}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
