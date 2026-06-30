import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, BadgeCheck, X, Ban } from 'lucide-react';
import { useCommunityStore } from '../../store/communityStore';
import { useUsersStore } from '../../store/usersStore';
import { useAuthStore } from '../../store/authStore';
import { getCompanyColor, getRank } from '../../utils/uiMeta';

// ── Helpers ───────────────────────────────────────────────────────────────────

function toDisplayMember(member) {
  if (!member) return null;
  return {
    ...member,
    avatar: member.avatar || member.name?.[0]?.toUpperCase() || '?',
    verified: member.verified ?? member.isVerified ?? false,
    role: member.role ?? member.jobRole ?? '',
  };
}

// Look up by id from real server-backed users.
function useMemberLookup() {
  const getById = useUsersStore(s => s.getById);
  const me = useAuthStore(s => s.user);
  return (id) => {
    if (!id) return null;
    if (id === 'me' || String(id) === String(me?.id)) return toDisplayMember(me);
    return toDisplayMember(getById(id)) || {
      id,
      name: 'Unknown member',
      avatar: '?',
      verified: false,
      role: '',
      company: '',
      college: '',
      gradYear: '',
      xp: 0,
      bio: '',
    };
  };
}

function timeAgo(iso) {
  const d = (Date.now() - new Date(iso).getTime()) / 1000;
  if (d < 60)        return 'just now';
  if (d < 3600)      return `${Math.floor(d / 60)}m ago`;
  if (d < 86400)     return `${Math.floor(d / 3600)}h ago`;
  if (d < 86400 * 7) return `${Math.floor(d / 86400)}d ago`;
  return new Date(iso).toLocaleDateString();
}

function Avatar({ member, size = 'md', onClick }) {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-16 h-16 text-2xl' };
  return (
    <div onClick={onClick}
      className={`rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold flex-shrink-0 ${sizes[size]} ${onClick ? 'cursor-pointer' : ''}`}>
      {member?.avatar || '?'}
    </div>
  );
}

function CompanyPill({ companyId }) {
  const color = getCompanyColor(companyId);
  return (
    <span className="px-2 py-0.5 rounded-md text-xs font-medium"
      style={{ background: `${color}20`, color }}>
      {companyId}
    </span>
  );
}

// ── Post Card ─────────────────────────────────────────────────────────────────

function PostCard({ post, kind }) {
  const lookupMember = useMemberLookup();
  const author = lookupMember(post.authorId);

  return (
    <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] p-5 space-y-3">
      {/* Author */}
      <div className="flex items-start gap-3">
        <Avatar member={author} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">{author?.name}</span>
            {author?.verified && <BadgeCheck size={14} className="text-indigo-500" />}
            {kind === 'experience' && (
              <>
                <span className="text-xs text-[#8890A8]">·</span>
                <CompanyPill companyId={post.company} />
                <span className="text-xs text-[#8890A8]">·</span>
                <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">{post.round}</span>
                <span className="text-xs text-[#8890A8]">·</span>
                <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">{post.year}</span>
              </>
            )}
          </div>
          <div className="text-xs text-[#8890A8]">{author?.role} · {timeAgo(post.createdAt)}</div>
        </div>
      </div>

      {/* Body */}
      {kind === 'experience' && post.title && (
        <h3 className="text-base font-semibold text-[#07090f] dark:text-[#F0F2FF]">{post.title}</h3>
      )}
      <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed whitespace-pre-wrap">{post.body}</p>
    </div>
  );
}

// ── Profile Modal ─────────────────────────────────────────────────────────────

function ProfileModal({ member, onClose, onChat }) {
  const block = useUsersStore(s => s.block);
  if (!member) return null;
  const rank = getRank(member.xp);
  const isRealUser = typeof member.id === 'string' && /^[a-f0-9]{24}$/i.test(member.id);

  async function handleBlock() {
    if (!confirm(`Block ${member.name}? They won't be able to message you and will disappear from the Members list.`)) return;
    await block(member.id);
    onClose();
  }
  return (
    <div onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div onClick={e => e.stopPropagation()}
        className="bg-white dark:bg-[#13131f] rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] max-w-md w-full p-6 space-y-4">
        <div className="flex justify-between items-start">
          <Avatar member={member} size="lg" />
          <button onClick={onClose} className="text-[#8890A8] hover:text-[#07090f] dark:hover:text-white">
            <X size={18} />
          </button>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{member.name}</h2>
            {member.verified && <BadgeCheck size={18} className="text-indigo-500" />}
          </div>
          <p className="text-sm text-[#3d4468] dark:text-[#8890A8]">{member.role} at <CompanyPill companyId={member.company} /></p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#F0F2FF] dark:bg-[#0d1520] p-3">
            <div className="text-xs text-[#8890A8]">College</div>
            <div className="text-xs font-semibold text-[#07090f] dark:text-[#F0F2FF] mt-1 leading-tight">{member.college}</div>
          </div>
          <div className="rounded-xl bg-[#F0F2FF] dark:bg-[#0d1520] p-3">
            <div className="text-xs text-[#8890A8]">Grad Year</div>
            <div className="text-base font-bold text-[#07090f] dark:text-[#F0F2FF] mt-1">{member.gradYear}</div>
          </div>
          <div className="rounded-xl bg-[#F0F2FF] dark:bg-[#0d1520] p-3">
            <div className="text-xs text-[#8890A8]">Rank</div>
            <div className="text-base font-bold mt-1" style={{ color: rank.color }}>{rank.icon} {rank.label}</div>
          </div>
        </div>
        <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed italic">"{member.bio}"</p>
        <button onClick={() => { onChat(member); onClose(); }}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all">
          <Send size={14} />
          Message {member.name.split(' ')[0]}
        </button>
        {isRealUser && (
          <button onClick={handleBlock}
            className="w-full py-2.5 rounded-xl border border-red-500/40 text-red-500 hover:bg-red-500/10 text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
            <Ban size={13} /> Block {member.name.split(' ')[0]}
          </button>
        )}
      </div>
    </div>
  );
}

// ── Tabs ──────────────────────────────────────────────────────────────────────

function ExperiencesTab() {
  const posts   = useCommunityStore(s => s.experiencePosts);
  const addPost = useCommunityStore(s => s.addPost);
  const syncPosts = useCommunityStore(s => s.syncPosts);
  const [filter, setFilter] = useState('All');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ title: '', company: '', role: '', round: '', year: '', experienceText: '' });
  const companies = useMemo(() => ['All', ...new Set(posts.map(p => p.company).filter(Boolean))], [posts]);
  const filtered  = filter === 'All' ? posts : posts.filter(p => p.company === filter);

  useEffect(() => { syncPosts(); }, [syncPosts]);

  const submit = async () => {
    if (!form.experienceText.trim() || !form.role.trim()) return;
    await addPost('experience', {
      title:          form.title,
      company:        form.company,
      role:           form.role,
      round:          form.round,
      year:           form.year ? Number(form.year) : undefined,
      experienceText: form.experienceText,
    });
    setForm({ title: '', company: '', role: '', round: '', year: '', experienceText: '' });
    setEditing(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex gap-2 flex-wrap flex-1">
          {companies.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all
                ${filter === c
                  ? 'border-indigo-500 bg-indigo-500 text-white'
                  : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-300'}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="flex-shrink-0">
          <button onClick={() => setEditing(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-indigo-600 text-white font-semibold shadow-lg hover:brightness-105 transform hover:-translate-y-0.5 transition-all duration-150 text-sm"
            style={{ boxShadow: '0 6px 20px rgba(99,102,241,0.35)' }}>
            Leave an interview experience
          </button>
        </div>
      </div>

      {editing && (
        <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white/6 p-4 glass">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Title (optional)" className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20" />
            <input value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} placeholder="Company" className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20" />
            <input value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} placeholder="Role (e.g. Software Engineer) *" className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20" />
            <input value={form.round} onChange={e => setForm(f => ({ ...f, round: e.target.value }))} placeholder="Round (e.g. Technical, HR)" className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20" />
            <input value={form.year} onChange={e => setForm(f => ({ ...f, year: e.target.value }))} placeholder="Year (e.g. 2026)" className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20" />
          </div>
          <textarea value={form.experienceText} onChange={e => setForm(f => ({ ...f, experienceText: e.target.value }))} rows={6} className="w-full p-3 mt-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 resize-none" placeholder="Share your experience... *" />
          <div className="mt-3 flex justify-end gap-3">
            <button onClick={() => { setEditing(false); setForm({ title: '', company: '', role: '', round: '', year: '', experienceText: '' }); }} className="px-4 py-2 rounded-md border">Cancel</button>
            <button onClick={submit} className="px-4 py-2 rounded-md bg-indigo-600 text-white font-semibold shadow hover:brightness-105">Post</button>
          </div>
        </div>
      )}

      {filtered.map(p => <PostCard key={p.id} post={p} kind="experience" />)}
    </div>
  );
}

function TipsTab() {
  const posts     = useCommunityStore(s => s.tipsPosts);
  const addPost   = useCommunityStore(s => s.addPost);
  const syncPosts = useCommunityStore(s => s.syncPosts);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ title: '', tipContent: '' });

  useEffect(() => { syncPosts(); }, [syncPosts]);

  const submit = async () => {
    if (!form.tipContent.trim() || !form.title.trim()) return;
    await addPost('tip', { title: form.title, tipContent: form.tipContent });
    setForm({ title: '', tipContent: '' });
    setEditing(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end">
        <button onClick={() => setEditing(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600 text-white font-semibold shadow-lg hover:brightness-105 transform hover:-translate-y-0.5 transition-all duration-150"
          style={{ boxShadow: '0 6px 20px rgba(99,102,241,0.35)' }}>
          Leave a quick tip
        </button>
      </div>

      {editing && (
        <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white/6 p-4 glass">
          <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 mb-3" placeholder="Title *" />
          <textarea value={form.tipContent} onChange={e => setForm(f => ({ ...f, tipContent: e.target.value }))} rows={4} className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 resize-none" placeholder="Share a quick tip... *" />
          <div className="mt-3 flex justify-end gap-3">
            <button onClick={() => { setEditing(false); setForm({ title: '', tipContent: '' }); }} className="px-4 py-2 rounded-md border">Cancel</button>
            <button onClick={submit} className="px-4 py-2 rounded-md bg-indigo-600 text-white font-semibold shadow hover:brightness-105">Post</button>
          </div>
        </div>
      )}

      {posts.map(p => <PostCard key={p.id} post={p} kind="tip" />)}
    </div>
  );
}

function MemberCard({ m, onOpenProfile, onChat }) {
  const rank = getRank(m.xp || 0);
  const avatar = toDisplayMember(m);
  return (
    <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] p-4 space-y-3">
      <div className="flex items-start gap-3">
        <Avatar member={avatar} size="md" onClick={() => onOpenProfile(avatar)} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF] truncate cursor-pointer hover:underline" onClick={() => onOpenProfile(avatar)}>{m.name}</span>
            {m.isVerified && <BadgeCheck size={13} className="text-indigo-500 flex-shrink-0" />}
          </div>
          <div className="text-xs text-[#3d4468] dark:text-[#8890A8] truncate">{m.jobRole || (m.isSenior ? 'Senior' : `${m.branch || ''} student`)}</div>
          <div className="flex items-center gap-2 mt-1">
            {m.company && <CompanyPill companyId={m.company} />}
            <span className="text-xs font-semibold" style={{ color: rank.color }}>{rank.icon} {m.xp || 0}</span>
          </div>
        </div>
      </div>
      {m.bio && <p className="text-xs text-[#1e2340] dark:text-[#c8cce0] line-clamp-2 leading-relaxed">{m.bio}</p>}
      <div className="flex gap-2">
        <button onClick={() => onOpenProfile(avatar)}
          className="flex-1 py-2 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] text-xs font-semibold text-[#3d4468] dark:text-[#8890A8] hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors">
          Profile
        </button>
        <button onClick={() => onChat(avatar)}
          className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1">
          <Send size={11} /> Chat
        </button>
      </div>
    </div>
  );
}

function MembersTab({ onOpenProfile, onChat }) {
  const seniors = useUsersStore(s => s.seniors);
  const peers   = useUsersStore(s => s.peers);
  const loaded  = useUsersStore(s => s.loaded);
  const sync    = useUsersStore(s => s.sync);

  useEffect(() => { sync(); }, [sync]);

  if (!loaded) return <div className="text-center py-12 text-sm text-[#8890A8]">Loading members…</div>;

  const Empty = ({ children }) => (
    <div className="text-sm text-[#8890A8] py-6 text-center border border-dashed border-[#E2E6F0] dark:border-[#272A38] rounded-2xl">
      {children}
    </div>
  );

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3 flex items-center gap-2">
          <BadgeCheck size={16} className="text-indigo-500" /> Seniors
          <span className="text-xs font-normal text-[#8890A8]">({seniors.length})</span>
        </h3>
        {seniors.length === 0 ? (
          <Empty>No seniors yet. Be the first to mark yourself as a graduate in Settings.</Empty>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {seniors.map(m => <MemberCard key={m.id} m={m} onOpenProfile={onOpenProfile} onChat={onChat} />)}
          </div>
        )}
      </section>

      <section>
        <h3 className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-3">
          Peers <span className="text-xs font-normal text-[#8890A8]">({peers.length})</span>
        </h3>
        {peers.length === 0 ? (
          <Empty>No peers yet. Invite your batchmates to join.</Empty>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {peers.map(m => <MemberCard key={m.id} m={m} onOpenProfile={onOpenProfile} onChat={onChat} />)}
          </div>
        )}
      </section>
    </div>
  );
}

// ── Community (main) ──────────────────────────────────────────────────────────

export default function Community() {
  const [tab, setTab] = useState('experiences');
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();
  const startDM  = useCommunityStore(s => s.startDM);
  const setActiveChat = useCommunityStore(s => s.setActiveChat);
  const syncUsers = useUsersStore(s => s.sync);

  useEffect(() => {
    syncUsers();
  }, [syncUsers]);

  async function handleChat(member) {
    if (!member) return;
    try {
      const id = await startDM(member.id);
      await setActiveChat(id);
      navigate('/app/messages');
    } catch (err) {
      alert(err?.response?.data?.message || 'Unable to start chat.');
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Community</h1>
        <p className="text-[#3d4468] dark:text-white text-xs sm:text-sm mt-0.5">
          Connect, discuss, and learn with other learners.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E2E6F0] dark:border-[#272A38] overflow-x-auto">
        {[
          ['experiences', '🎯 Interview Experiences'],
          ['tips',        '💡 Quick Tips'],
          ['members',     '👥 Members'],
        ].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-all -mb-px whitespace-nowrap
              ${tab === id
                ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-[#3d4468] dark:text-[#8890A8] hover:text-[#4B5168]'}`}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'experiences' && <ExperiencesTab onOpenProfile={setProfile} onChat={handleChat} />}
      {tab === 'tips'        && <TipsTab        onOpenProfile={setProfile} onChat={handleChat} />}
      {tab === 'members'     && <MembersTab     onOpenProfile={setProfile} onChat={handleChat} />}

      {profile && <ProfileModal member={profile} onClose={() => setProfile(null)} onChat={handleChat} />}
    </div>
  );
}
