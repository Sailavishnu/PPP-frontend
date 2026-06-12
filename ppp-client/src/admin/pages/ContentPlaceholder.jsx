import { AlertCircle, FileText, GraduationCap, Wand2 } from 'lucide-react';

const items = [
  { title: 'Subjects', status: 'Coming Soon', icon: FileText },
  { title: 'Aptitude', status: 'Coming Soon', icon: Wand2 },
  { title: 'Interview Preparation', status: 'Coming Soon', icon: GraduationCap },
];

export default function ContentPlaceholder() {
  return (
    <div className="space-y-4">
      <section className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
          Learning Content
        </p>
        <h1 className="mt-1 text-2xl font-black text-[#0F1730] dark:text-white">Placeholder only</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4D597E] dark:text-[#B9C3F5]">
          The current PPP content remains managed in the existing frontend system. This page is intentionally read-only and does not expose CRUD, storage, or migration flows.
        </p>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {items.map(({ title, status, icon: Icon }) => (
          <article key={title} className="rounded-[26px] border border-[#D7DCEF] bg-white/90 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/70">
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-[#111C45] p-3 text-white">
                <Icon size={18} />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
                <AlertCircle size={12} />
                {status}
              </span>
            </div>
            <h2 className="mt-4 text-lg font-black text-[#0F1730] dark:text-white">{title}</h2>
            <p className="mt-2 text-sm text-[#4D597E] dark:text-[#B9C3F5]">This section is reserved for future expansion.</p>
          </article>
        ))}
      </section>
    </div>
  );
}
