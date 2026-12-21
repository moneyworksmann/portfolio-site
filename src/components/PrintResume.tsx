"use client";

/** Prints the one-page résumé without leaving the page (loads /resume in a hidden frame). */
export default function PrintResume({ className, label = "Print résumé" }: { className?: string; label?: string }) {
  function go() {
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
    f.src = "/resume?print=1";
    f.onload = () => { setTimeout(() => { f.contentWindow?.print(); setTimeout(() => f.remove(), 2000); }, 300); };
    document.body.appendChild(f);
  }
  return <button type="button" className={className} onClick={go}>{label}</button>;
}
