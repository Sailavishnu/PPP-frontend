import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const RESOURCES = [
  { category: 'DSA', items: [
    { title: 'Striver\'s A-Z Sheet', type: 'Sheet', link: '#', desc: '455 problems, most comprehensive DSA sheet' },
    { title: 'NeetCode 150', type: 'Sheet', link: '#', desc: 'Curated 150 problems for FAANG prep' },
    { title: 'Love Babbar 450', type: 'Sheet', link: '#', desc: '450 problems organized by topic' },
  ]},
  { category: 'YouTube', items: [
    { title: 'take U forward', type: 'Video', link: '#', desc: 'Best DSA + System Design content in Hindi/English' },
    { title: 'Apna College', type: 'Video', link: '#', desc: 'Complete DSA + placement preparation' },
    { title: 'CodeWithHarry', type: 'Video', link: '#', desc: 'Full stack + Python + placement tips' },
  ]},
  { category: 'Practice', items: [
    { title: 'LeetCode', type: 'Platform', link: '#', desc: '2500+ problems, contests, company filters' },
    { title: 'HackerRank', type: 'Platform', link: '#', desc: 'Good for beginners, TCS-like practice' },
    { title: 'GeeksForGeeks', type: 'Platform', link: '#', desc: 'Theory + problems, campus drive patterns' },
  ]},
];

const typeBadge = { Sheet: 'accent', Video: 'info', Platform: 'success' };

export default function Resources() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Resources</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">Curated external resources handpicked by placed seniors</p>
      </div>
      {RESOURCES.map(section => (
        <div key={section.category}>
          <h2 className="text-sm font-semibold text-[#1e2340] dark:text-[#9096B0] uppercase tracking-wider mb-3">{section.category}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {section.items.map(item => (
              <Card key={item.title} hover className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">{item.title}</h3>
                  <Badge variant={typeBadge[item.type]}>{item.type}</Badge>
                </div>
                <p className="text-xs text-[#3d4468] dark:text-[#8890A8] leading-relaxed mb-3">{item.desc}</p>
                <a href={item.link} className="text-xs text-indigo-500 hover:text-indigo-600 font-medium">Open →</a>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
