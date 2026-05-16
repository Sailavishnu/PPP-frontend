import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { MOCK_COMPANIES } from '../../data/mockData';
import { useCardAnimate } from '../../hooks/useCardAnimate';

const diffBadge = { Easy: 'success', Medium: 'warning', Hard: 'danger' };

export default function Companies() {
  const animRef = useCardAnimate();
  return (
    <div className="space-y-6" ref={animRef}>
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Company Hub</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">Drive patterns, interview rounds, and preparation guides</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_COMPANIES.map((company, idx) => (
          <Card key={company.id} i={idx} hover className="p-5">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl font-bold" style={{ background: company.color }}>
                {company.logo}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">{company.name}</h3>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{company.role}</div>
                <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">{company.ctc}</div>
              </div>
              <Badge variant={diffBadge[company.difficulty]}>{company.difficulty}</Badge>
            </div>

            <div className="mb-4">
              <div className="text-xs font-medium text-[#1e2340] dark:text-[#9096B0] mb-2">Interview Rounds</div>
              <div className="flex flex-wrap gap-1.5">
                {company.rounds.map(r => (
                  <span key={r} className="px-2 py-0.5 rounded-full text-xs bg-white/30 dark:bg-white/08 border border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0]">{r}</span>
                ))}
              </div>
            </div>

            <Button size="sm" variant="secondary" className="w-full">View Prep Guide</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
