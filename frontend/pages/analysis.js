import { useState } from "react";

import Navbar from "../components/Navbar";
import { analyzeFile } from "../services/api";

export default function AnalysisPage() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onAnalyze = async () => {
    if (!file) return;
    try {
      setError("");
      setLoading(true);
      const response = await analyzeFile(file);
      const confidencePercent = Math.round(Number(response.data.confidence || 0) * 100);
      setResult({ ...response.data, confidencePercent });
    } catch (err) {
      setError(err.response?.data?.detail || "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-3 py-8">
        <h1 className="text-center font-display text-3xl font-bold text-textMain md:text-4xl">Image and PDF Analysis</h1>

        <section className="mt-5 rounded-xl bg-card p-5 shadow-lg border border-primary/20">
          <h2 className="text-3xl font-semibold text-accent">Upload an Image or PDF for Analysis</h2>
          <div className="mt-3 rounded-lg border border-dashed border-accent/50 bg-background/50 p-8 text-center">
            <div className="text-6xl text-accent">⇪</div>
            <p className="text-xl font-semibold text-accent">Upload Image or PDF</p>
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.webp,.pdf"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
              className="mx-auto mt-2 block text-lg"
            />
            <p className="mt-2 text-sm text-textSecondary">{file ? file.name : "Choose an X-ray image or a report PDF"}</p>
          </div>
          <button
            onClick={onAnalyze}
            disabled={!file || loading}
            className="mt-4 w-full rounded-full bg-gradient-to-r from-primary to-accent py-3 text-lg font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 disabled:opacity-60 md:text-xl"
          >
            {loading ? "Analyzing..." : "Analyze File"}
          </button>
          {error && <p className="mt-3 text-lg text-red-500">{error}</p>}
        </section>

        {result && (
          <section className="mt-5 rounded-xl bg-card p-5 shadow-lg border border-primary/20 text-textMain">
            <h2 className="text-4xl font-bold text-accent md:text-5xl">Analysis Results</h2>
            <p className="mt-3 text-xl font-semibold text-accent">Primary Diagnosis:</p>
            <p className="text-lg text-textMain md:text-xl">{result.condition || "Unspecified"}</p>

            <p className="mt-3 text-xl font-semibold text-accent">Confidence Level:</p>
            <div className="mt-1 h-3 w-full rounded bg-card border border-primary/30">
              <div className="h-3 rounded bg-gradient-to-r from-primary to-accent" style={{ width: `${result.confidencePercent}%` }} />
            </div>
            <p className="mt-2 text-lg text-textMain md:text-xl">{result.confidencePercent}% confidence</p>

            {result.findings && (
              <>
                <p className="mt-3 text-xl font-semibold text-accent">Findings:</p>
                <p className="text-lg text-textMain md:text-xl">{result.findings}</p>
              </>
            )}

            <p className="mt-3 text-xl font-semibold text-accent">Recommended Actions:</p>
            <p className="text-lg text-textMain md:text-xl">{result.suggestion}</p>
          </section>
        )}
      </main>
    </div>
  );
}
