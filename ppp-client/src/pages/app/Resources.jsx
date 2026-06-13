import { useMemo, useState } from 'react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import resources from '../../data/resourcesData';

const subjects = [
  'All',
  'DSA',
  'DAA',
  'OOP',
  'OS',
  'CN',
  'COA',
  'DBMS',
  'SE',
  'Web Development',
  'Quantitative Aptitude',
  'Logical Reasoning',
];

const languages = ['All', 'English', 'Tamil'];
const types = ['All', 'YouTube Channel', 'YouTube Playlist', 'Website', 'Online Course'];

const typeBadge = {
  'YouTube Channel': 'info',
  'YouTube Playlist': 'accent',
  Website: 'success',
  'Online Course': 'warning',
};

export default function Resources() {
  const [subject, setSubject] = useState('All');
  const [language, setLanguage] = useState('All');
  const [type, setType] = useState('All');

  const filteredResources = useMemo(() => {
    return resources.filter(item => {
      const matchSubject = subject === 'All' || item.subject === subject;
      const matchLanguage = language === 'All' || item.language === language;
      const matchType = type === 'All' || item.type === type;
      return matchSubject && matchLanguage && matchType;
    });
  }, [subject, language, type]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Resources</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">
          Curated resources in English and Tamil with filters for subject, language, and type.
        </p>
        <p className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[13px] text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
          Almost all the link will work fine . Still, if a resource link does not open or is not found, just search the resource title on the web to get the latest result.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block text-xs font-semibold uppercase text-[#1e2340] dark:text-[#9096B0]">
          Subject
          <select
            value={subject}
            onChange={e => setSubject(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
          >
            {subjects.map(value => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-semibold uppercase text-[#1e2340] dark:text-[#9096B0]">
          Language
          <select
            value={language}
            onChange={e => setLanguage(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
          >
            {languages.map(value => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-semibold uppercase text-[#1e2340] dark:text-[#9096B0]">
          Type
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
          >
            {types.map(value => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredResources.map(resource => (
          <Card key={resource.id} hover className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">{resource.title}</h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#6b7280] dark:text-slate-400 mt-1">
                  {resource.subject} • {resource.language}
                </p>
              </div>
              <Badge variant={typeBadge[resource.type] || 'secondary'}>{resource.type}</Badge>
            </div>
            <p className="text-xs text-[#3d4468] dark:text-[#8890A8] leading-relaxed mb-3">{resource.desc}</p>
            <a
              href={resource.link}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-300"
            >
              Open →
            </a>
          </Card>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
          No resources found for the selected filters. Try changing subject, language, or type.
        </div>
      )}
    </div>
  );
}
