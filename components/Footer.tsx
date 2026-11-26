import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-slate-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name} · AI Engineer
        </p>
        <p>Client names are kept confidential. Demos are shared with permission.</p>
      </div>
    </footer>
  );
}
