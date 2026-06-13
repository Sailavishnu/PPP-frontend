import { AlertCircle, FileText, GraduationCap, Wand2 } from 'lucide-react';

const items = [
  { title: 'Subjects', status: 'Coming Soon', icon: FileText },
  { title: 'Aptitude', status: 'Coming Soon', icon: Wand2 },
  { title: 'Interview Preparation', status: 'Coming Soon', icon: GraduationCap },
];

export default function ContentPlaceholder() {
  return (
    <div className="space-y-4">
      <section className="rounded-[26px] border border-[#D8E2F0] bg-white p-4 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489]">
          Learning Content
        </p>
        <h1 className="mt-1 text-2xl font-black text-[#0F1730]">Placeholder only</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4D597E]">
          The current PPP content remains managed in the existing frontend system. This page is intentionally read-only and does not expose CRUD, storage, or migration flows.
        </p>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {items.map(({ title, status, icon: Icon }) => (
          <article key={title} className="rounded-[26px] border border-[#D8E2F0] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-[#111C45] p-3 text-white">
                <Icon size={18} />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                <AlertCircle size={12} />
                {status}
              </span>
            </div>
            <h2 className="mt-4 text-lg font-black text-[#0F1730]">{title}</h2>
            <p className="mt-2 text-sm text-[#4D597E]">This section is reserved for future expansion.</p>
          </article>
        ))}
      </section>
    </div>
  );
}
