import Link from "next/link";
import { ArrowRight, FileText, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 relative">
      <div className="max-w-3xl text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
          Professional Career Toolkit
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Create a standardized DOCX resume or analyze an existing document for
          ATS compatibility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl px-4">
        <Link
          href="/builder"
          className="group bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 border border-blue-100">
            <FileText size={24} strokeWidth={2} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Build Resume
          </h2>
          <p className="text-slate-600 mb-6 leading-relaxed text-sm">
            Generate a clean, professional DOCX resume using standard formatting
            rules. Data updates in real-time.
          </p>
          <div className="flex items-center text-blue-600 font-semibold text-sm gap-2 group-hover:gap-3 transition-all duration-200">
            Open Builder <ArrowRight size={16} />
          </div>
        </Link>

        <Link
          href="/analyzer"
          className="group bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 border border-blue-100">
            <Activity size={24} strokeWidth={2} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Analyze ATS</h2>
          <p className="text-slate-600 mb-6 leading-relaxed text-sm">
            Upload a DOCX file to review formatting, keyword density, and
            structural compliance against ATS standards.
          </p>
          <div className="flex items-center text-blue-600 font-semibold text-sm gap-2 group-hover:gap-3 transition-all duration-200">
            Run Analysis <ArrowRight size={16} />
          </div>
        </Link>
      </div>
    </div>
  );
}
