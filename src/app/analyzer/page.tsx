"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  FileText,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  Target,
} from "lucide-react";

export default function AnalyzerPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select a document.");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      alert("Analysis failed. Please ensure the file is a valid DOCX.");
    } finally {
      setLoading(false);
    }
  };

  const getScoreTheme = (score: number) => {
    if (score >= 80)
      return {
        text: "text-green-700",
        stroke: "text-green-500",
        bg: "bg-green-100",
      };
    if (score >= 60)
      return {
        text: "text-amber-700",
        stroke: "text-amber-500",
        bg: "bg-amber-100",
      };
    return {
      text: "text-rose-700",
      stroke: "text-rose-500",
      bg: "bg-rose-100",
    };
  };

  return (
    <div className="min-h-screen p-6 md:p-10 relative">
      <button
        onClick={() => router.push("/")}
        className="absolute top-6 left-6 p-2 bg-white shadow-sm border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium z-20">
        <ChevronLeft size={16} /> Back
      </button>

      <div className="max-w-5xl mx-auto space-y-8 pt-8">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center max-w-2xl mx-auto">
          <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-blue-600">
            <Target size={24} strokeWidth={2} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            ATS Analysis
          </h2>
          <p className="text-slate-600 mb-8 text-sm">
            Upload a DOCX file to review structure and keyword optimization.
          </p>

          <div
            className="border-2 border-dashed border-slate-300 bg-slate-50 rounded-xl p-10 hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer flex flex-col items-center gap-3"
            onClick={() => fileInputRef.current?.click()}>
            <UploadCloud
              className="w-10 h-10 text-slate-400"
              strokeWidth={1.5}
            />
            <div className="text-slate-700 text-sm font-medium">
              {file ? (
                <span className="text-blue-600 flex items-center gap-2">
                  <FileText size={18} /> {file.name}
                </span>
              ) : (
                "Select Document"
              )}
            </div>
            <input
              type="file"
              accept=".docx"
              ref={fileInputRef}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!file || loading}
            className="mt-6 w-full bg-blue-600 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors">
            {loading ? "Analyzing Document..." : "Run Analysis"}
          </button>
        </section>

        {result &&
          (() => {
            const theme = getScoreTheme(result.ats_score);
            return (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:col-span-1 flex flex-col items-center text-center">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">
                    Score
                  </h3>
                  <div className="relative flex items-center justify-center w-40 h-40 mb-6">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        className="text-slate-100 stroke-current"
                        strokeWidth="10"
                        fill="transparent"
                      />
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        className={`${theme.stroke} stroke-current transition-all duration-1000`}
                        strokeWidth="10"
                        fill="transparent"
                        strokeDasharray="440"
                        strokeDashoffset={440 - (440 * result.ats_score) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-5xl font-bold text-slate-900">
                      {result.ats_score}
                    </span>
                  </div>
                  <span
                    className={`px-4 py-1.5 rounded-lg font-bold text-xs ${theme.bg} ${theme.text}`}>
                    {result.ranking}
                  </span>

                  <div className="w-full pt-6 border-t border-slate-100 mt-6 grid grid-cols-2 gap-4 text-left">
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">
                        Words
                      </p>
                      <p className="text-xl font-bold text-slate-900">
                        {result.metrics.word_count}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">
                        Action Verbs
                      </p>
                      <p className="text-xl font-bold text-slate-900">
                        {result.metrics.action_verbs_found}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2 flex flex-col gap-6">
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
                      <FileText className="text-blue-500" size={18} /> Found
                      Sections
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {result.found_sections.map((s: string, i: number) => (
                        <span
                          key={i}
                          className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1 rounded-md text-xs font-semibold capitalize">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                      <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
                        <AlertCircle className="text-rose-500" size={18} />{" "}
                        Issues
                      </h3>
                      <ul className="space-y-3">
                        {result.mistakes.map((m: string, i: number) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs font-medium text-slate-700">
                            <span className="min-w-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5" />{" "}
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                      <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
                        <CheckCircle2 className="text-green-500" size={18} />{" "}
                        Suggestions
                      </h3>
                      <ul className="space-y-3">
                        {result.suggestions.map((s: string, i: number) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs font-medium text-slate-700">
                            <CheckCircle2
                              className="min-w-3.5 text-green-500 mt-0.5"
                              size={14}
                            />{" "}
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
      </div>
    </div>
  );
}
