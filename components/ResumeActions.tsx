"use client";

import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, Printer } from "lucide-react";

export default function ResumeActions() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-8 pb-5 border-b border-[#E7E2D6]">
      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-wider text-[#57534E] hover:text-[#1C1917] transition inline-flex items-center gap-2 editorial-link"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handlePrint}
          className="font-mono text-xs px-3.5 py-2 rounded-lg bg-[#FAF8F5] hover:bg-[#EFE9DC] text-[#44403C] hover:text-[#1C1917] border border-[#DDD7C9] transition inline-flex items-center gap-1.5"
        >
          <Printer className="w-3.5 h-3.5 opacity-70" />
          <span>Print</span>
        </button>

        <a
          href="/Masahisa-Sekita-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs px-3.5 py-2 rounded-lg bg-[#FAF8F5] hover:bg-[#EFE9DC] text-[#44403C] hover:text-[#1C1917] border border-[#DDD7C9] transition inline-flex items-center gap-1.5"
        >
          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          <span>Open PDF</span>
        </a>

        <a
          href="/Masahisa-Sekita-Resume.pdf"
          download="Masahisa-Sekita-Resume.pdf"
          className="font-mono text-xs px-4 py-2 rounded-lg bg-[#1C1917] hover:bg-[#E52E1E] text-[#FAF8F5] transition inline-flex items-center gap-1.5 shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download PDF</span>
        </a>
      </div>
    </div>
  );
}
