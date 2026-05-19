import { useState, useEffect, useRef, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Send, Hash, ArrowLeft, Search, BadgeCheck,
  MoreVertical, Plus, Trash2, UserX, X, Ban,
} from 'lucide-react';
import { MOCK_COMPANIES } from '../../data/mockData';
import { useCommunityStore } from '../../store/communityStore';
import { useAuthStore } from '../../store/authStore';
import { useUsersStore } from '../../store/usersStore';
import { useNotificationStore } from '../../store/notificationStore';

const EMPTY_MESSAGES = [];
const UNSEND_WINDOW_MS = 60 * 60 * 1000;

function timeAgo(iso) {
  const d = (Date.now() - new Date(iso).getTime()) / 1000;
  if (d < 60)        return 'now';
  if (d < 3600)      return `${Math.floor(d / 60)}m`;
  if (d < 86400)     return `${Math.floor(d / 3600)}h`;
  if (d < 86400 * 7) return `${Math.floor(d / 86400)}d`;
  return new Date(iso).toLocaleDateString();
}

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function initials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || name[0].toUpperCase();
}

function getConversationMeta(conv, myId, lookupUser) {
  if (!conv) return null;
  if (conv.type === 'group') {
    const company = MOCK_COMPANIES.find(c => c.id === conv.company);
    const count = (conv.participants?.length) ?? (conv.members?.length) ?? 0;
    return {
      title: `#${conv.name || 'channel'}`,
      subtitle: `${count} member${count === 1 ? '' : 's'}`,
      color: company?.color || '#6366f1',
      letter: '#',
      isGroup: true,
      peer: null,
    };
  }
  const peerId = conv.peerId
    ?? (conv.participants || []).find(id => String(id) !== String(myId));
  const peer = lookupUser ? lookupUser(peerId) : null;
  return {
    title: peer?.name || 'Loading…',
    subtitle: peer?.jobRole
      ? `${peer.jobRole}${peer.company ? ` · ${peer.company}` : ''}`
      : (peer?.college || ''),
    color: '#6366f1',
    letter: initials(peer?.name),
    isGroup: false,
    verified: peer?.isVerified,
    peer,
    peerId,
  };
}

// ── Sidebar ───────────────────────────────────────────────────────────────────

function ConversationList({ onSelect, activeId, search, setSearch, onNewChat }) {
  const conversations = useCommunityStore(s => s.conversations);
  const messages      = useCommunityStore(s => s.messages);
  const myId          = useAuthStore(s => s.user?.id);
  const lookupUser    = useUsersStore(s => s.getById);

  const sorted = useMemo(() => {
    return [...conversations].sort((a, b) => {
      const aMsgs = messages[a.id] || [];
      const bMsgs = messages[b.id] || [];
      const aTime = aMsgs.length ? new Date(aMsgs[aMsgs.length - 1].createdAt).getTime() : 0;
      const bTime = bMsgs.length ? new Date(bMsgs[bMsgs.length - 1].createdAt).getTime() : 0;
      return bTime - aTime;
    });
  }, [conversations, messages]);

  const filtered = sorted.filter(c => {
    if (!search.trim()) return true;
    const meta = getConversationMeta(c, myId, lookupUser);
    return meta?.title.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="h-full flex flex-col">
      <div className="p-3 border-b border-[#E2E6F0] dark:border-[#272A38] flex gap-2">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8890A8]" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search…"
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] text-sm outline-none focus:border-indigo-500" />
        </div>
        <button onClick={onNewChat} title="New chat"
          className="w-9 h-9 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center transition-colors">
          <Plus size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 && (
          <div className="text-center py-12 px-4 text-xs text-[#8890A8]">
            {conversations.length === 0
              ? 'No conversations yet. Tap + to start one.'
              : 'No conversations match.'}
          </div>
        )}
        {filtered.map(c => {
          const meta = getConversationMeta(c, myId, lookupUser);
          if (!meta) return null;
          const msgs = messages[c.id] || [];
          const last = msgs[msgs.length - 1];
          const isActive = c.id === activeId;
          const lastIsMine = last && String(last.authorId) === String(myId);
          return (
            <button key={c.id} onClick={() => onSelect(c.id)}
              className={`w-full flex items-start gap-3 p-3 border-b border-[#E2E6F0] dark:border-[#272A38] text-left transition-colors
                ${isActive
                  ? 'bg-indigo-50 dark:bg-indigo-900/20'
                  : 'hover:bg-[#F8F9FF] dark:hover:bg-[#13131f]'}`}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{ background: meta.color }}>
                {meta.isGroup ? <Hash size={16} /> : meta.letter}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 min-w-0">
                    <span className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF] truncate">{meta.title}</span>
                    {meta.verified && <BadgeCheck size={12} className="text-indigo-500 flex-shrink-0" />}
                  </div>
                  {last && <span className="text-xs text-[#8890A8] flex-shrink-0">{timeAgo(last.createdAt)}</span>}
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <p className="text-xs text-[#3d4468] dark:text-[#8890A8] truncate">
                    {last
                      ? (last.deleted
                          ? <span className="italic">message deleted</span>
                          : `${lastIsMine ? 'You: ' : ''}${last.body}`)
                      : meta.subtitle}
                  </p>
                  {c.unread > 0 && (
                    <span className="bg-indigo-500 text-white text-[10px] font-bold rounded-full px-1.5 min-w-[18px] h-[18px] flex items-center justify-center flex-shrink-0">
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Header menu (3-dot) ───────────────────────────────────────────────────────

function HeaderMenu({ onViewProfile, onBlock, onDelete, peer }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handle(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    if (open) document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(v => !v)}
        className="w-9 h-9 rounded-lg hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] text-[#3d4468] dark:text-[#8890A8] flex items-center justify-center">
        <MoreVertical size={18} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 w-52 bg-white dark:bg-[#13131f] border border-[#E2E6F0] dark:border-[#272A38] rounded-xl shadow-lg overflow-hidden z-10">
          {peer && (
            <button onClick={() => { setOpen(false); onViewProfile(); }}
              className="w-full px-3 py-2.5 text-left text-sm hover:bg-[#F8F9FF] dark:hover:bg-[#1a1a2e] text-[#1e2340] dark:text-[#c8cce0] flex items-center gap-2">
              View profile
            </button>
          )}
          {peer && (
            <button onClick={() => { setOpen(false); onBlock(); }}
              className="w-full px-3 py-2.5 text-left text-sm hover:bg-[#F8F9FF] dark:hover:bg-[#1a1a2e] text-amber-600 flex items-center gap-2">
              <Ban size={14} /> Block {peer.name}
            </button>
          )}
          <button onClick={() => { setOpen(false); onDelete(); }}
            className="w-full px-3 py-2.5 text-left text-sm hover:bg-[#F8F9FF] dark:hover:bg-[#1a1a2e] text-red-500 flex items-center gap-2">
            <Trash2 size={14} /> Delete conversation
          </button>
        </div>
      )}
    </div>
  );
}

// ── Message bubble with hover menu ────────────────────────────────────────────

function MessageBubble({ m, isMe, showAuthor, author, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handle(e) { if (ref.current && !ref.current.contains(e.target)) setMenuOpen(false); }
    if (menuOpen) document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [menuOpen]);

  const canUnsend = isMe && !m.deleted && (Date.now() - new Date(m.createdAt).getTime()) < UNSEND_WINDOW_MS;

  return (
    <div className={`group flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
      {!isMe && (
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {initials(author?.name)}
        </div>
      )}
      <div className={`max-w-[75%] ${isMe ? 'items-end' : 'items-start'} flex flex-col relative`}>
        {showAuthor && <span className="text-xs text-[#8890A8] mb-0.5 px-2">{author?.name || 'Unknown'}</span>}
        <div className="flex items-center gap-1">
          {isMe && (
            <div className="relative" ref={ref}>
              <button onClick={() => setMenuOpen(v => !v)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded text-[#8890A8] hover:text-[#3d4468]">
                <MoreVertical size={14} />
              </button>
              {menuOpen && (
                <div className="absolute right-full top-0 mr-1 w-44 bg-white dark:bg-[#13131f] border border-[#E2E6F0] dark:border-[#272A38] rounded-xl shadow-lg overflow-hidden z-10">
                  <button onClick={() => { setMenuOpen(false); onDelete('me'); }}
                    className="w-full px-3 py-2 text-left text-xs hover:bg-[#F8F9FF] dark:hover:bg-[#1a1a2e] text-[#1e2340] dark:text-[#c8cce0]">
                    Delete for me
                  </button>
                  {canUnsend && (
                    <button onClick={() => { setMenuOpen(false); onDelete('everyone'); }}
                      className="w-full px-3 py-2 text-left text-xs hover:bg-[#F8F9FF] dark:hover:bg-[#1a1a2e] text-red-500">
                      Delete for everyone
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
          <div className={`rounded-2xl px-3.5 py-2 text-sm leading-relaxed
            ${m.deleted
              ? 'bg-[#F0F2FF] dark:bg-[#1a1a2e] text-[#8890A8] italic'
              : isMe
                ? 'bg-indigo-600 text-white rounded-br-sm'
                : 'bg-white dark:bg-[#13131f] border border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#c8cce0] rounded-bl-sm'}`}>
            {m.deleted ? 'This message was deleted' : m.body}
          </div>
          {!isMe && (
            <div className="relative" ref={ref}>
              <button onClick={() => setMenuOpen(v => !v)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded text-[#8890A8] hover:text-[#3d4468]">
                <MoreVertical size={14} />
              </button>
              {menuOpen && (
                <div className="absolute left-full top-0 ml-1 w-44 bg-white dark:bg-[#13131f] border border-[#E2E6F0] dark:border-[#272A38] rounded-xl shadow-lg overflow-hidden z-10">
                  <button onClick={() => { setMenuOpen(false); onDelete('me'); }}
                    className="w-full px-3 py-2 text-left text-xs hover:bg-[#F8F9FF] dark:hover:bg-[#1a1a2e] text-[#1e2340] dark:text-[#c8cce0]">
                    Delete for me
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        <span className="text-[10px] text-[#8890A8] mt-0.5 px-2">{formatTime(m.createdAt)}</span>
      </div>
    </div>
  );
}

// ── Chat window ──────────────────────────────────────────────────────────────

function ChatWindow({ chatId, onBack, onViewProfile }) {
  const conversation     = useCommunityStore(s => s.conversations.find(c => c.id === chatId));
  const messages         = useCommunityStore(s => s.messages[chatId]) ?? EMPTY_MESSAGES;
  const sendMessage      = useCommunityStore(s => s.sendMessage);
  const loadMessages     = useCommunityStore(s => s.loadMessages);
  const deleteMessage    = useCommunityStore(s => s.deleteMessage);
  const hideConversation = useCommunityStore(s => s.hideConversation);
  const blockUser        = useUsersStore(s => s.block);
  const markNotifsByTarget = useNotificationStore(s => s.markByTarget);
  const myId             = useAuthStore(s => s.user?.id);
  const lookupUser       = useUsersStore(s => s.getById);
  const [text, setText] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (!chatId) return;
    loadMessages(chatId);
    markNotifsByTarget(`/app/messages?chat=${chatId}`);
    const t = setInterval(() => loadMessages(chatId), 5000);
    return () => clearInterval(t);
  }, [chatId, loadMessages, markNotifsByTarget]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  if (!conversation) {
    return (
      <div className="h-full flex items-center justify-center text-center p-8">
        <div className="space-y-2">
          <div className="text-4xl">💬</div>
          <p className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">Select a conversation</p>
          <p className="text-xs text-[#8890A8]">Pick a chat from the sidebar or start a new one.</p>
        </div>
      </div>
    );
  }

  const meta = getConversationMeta(conversation, myId, lookupUser);

  function handleSend() {
    if (!text.trim()) return;
    sendMessage(chatId, text.trim());
    setText('');
  }

  function handleDeleteConvo() {
    if (!confirm('Delete this conversation? It will disappear from your list. The other person will still see it.')) return;
    hideConversation(chatId);
  }

  function handleBlock() {
    if (!meta.peer) return;
    if (!confirm(`Block ${meta.peer.name}? They won't be able to message you and you won't see them in Members.`)) return;
    blockUser(meta.peer.id);
    hideConversation(chatId);
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 p-3 border-b border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f]">
        <button onClick={onBack} className="md:hidden text-[#3d4468] dark:text-[#8890A8]">
          <ArrowLeft size={18} />
        </button>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
          style={{ background: meta.color }}>
          {meta.isGroup ? <Hash size={16} /> : meta.letter}
        </div>
        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => meta.peer && onViewProfile(meta.peer)}>
          <div className="flex items-center gap-1">
            <span className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF] truncate">{meta.title}</span>
            {meta.verified && <BadgeCheck size={13} className="text-indigo-500" />}
          </div>
          <div className="text-xs text-[#8890A8] truncate">{meta.subtitle}</div>
        </div>
        <HeaderMenu
          peer={meta.peer}
          onViewProfile={() => onViewProfile(meta.peer)}
          onBlock={handleBlock}
          onDelete={handleDeleteConvo}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAFBFF] dark:bg-[#0a0a14]">
        {messages.length === 0 && (
          <div className="text-center text-xs text-[#8890A8] py-8">No messages yet — say hi!</div>
        )}
        {messages.map((m, i) => {
          const isMe = String(m.authorId) === String(myId) || m.authorId === 'me';
          const author = lookupUser(m.authorId);
          const prev = messages[i - 1];
          const showAuthor = !isMe && meta.isGroup && (!prev || String(prev.authorId) !== String(m.authorId));
          return (
            <MessageBubble
              key={m.id}
              m={m}
              isMe={isMe}
              author={author}
              showAuthor={showAuthor}
              onDelete={(scope) => deleteMessage(chatId, m.id, scope)}
            />
          );
        })}
        <div ref={endRef} />
      </div>

      <div className="p-3 border-t border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f]">
        <div className="flex gap-2">
          <input value={text} onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
            placeholder={meta.isGroup ? `Message #${conversation.name}` : `Message ${meta.title}`}
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#0a0a14] text-sm outline-none focus:border-indigo-500" />
          <button onClick={handleSend} disabled={!text.trim()}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors">
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── New chat picker ──────────────────────────────────────────────────────────

function NewChatPicker({ onClose, onPick }) {
  const seniors = useUsersStore(s => s.seniors);
  const peers   = useUsersStore(s => s.peers);
  const [q, setQ] = useState('');

  const match = (u) => {
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return [u.name, u.college, u.company, u.jobRole].filter(Boolean).some(v => v.toLowerCase().includes(s));
  };

  const sSeniors = seniors.filter(match);
  const sPeers   = peers.filter(match);

  return (
    <div onClick={onClose}
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div onClick={e => e.stopPropagation()}
        className="bg-white dark:bg-[#13131f] rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] max-w-lg w-full max-h-[80vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-[#E2E6F0] dark:border-[#272A38]">
          <h3 className="text-base font-semibold text-[#07090f] dark:text-[#F0F2FF]">New conversation</h3>
          <button onClick={onClose} className="text-[#8890A8] hover:text-[#07090f] dark:hover:text-white">
            <X size={18} />
          </button>
        </div>
        <div className="p-3 border-b border-[#E2E6F0] dark:border-[#272A38]">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8890A8]" />
            <input value={q} onChange={e => setQ(e.target.value)}
              placeholder="Search by name, college, company…" autoFocus
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] text-sm outline-none focus:border-indigo-500" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {sSeniors.length === 0 && sPeers.length === 0 && (
            <div className="text-center py-12 text-xs text-[#8890A8]">No people match.</div>
          )}
          {sSeniors.length > 0 && (
            <>
              <div className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-[#8890A8] bg-[#F8F9FF] dark:bg-[#0a0a14]">
                Seniors
              </div>
              {sSeniors.map(u => <PickerRow key={u.id} user={u} onPick={onPick} />)}
            </>
          )}
          {sPeers.length > 0 && (
            <>
              <div className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-[#8890A8] bg-[#F8F9FF] dark:bg-[#0a0a14]">
                Peers
              </div>
              {sPeers.map(u => <PickerRow key={u.id} user={u} onPick={onPick} />)}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PickerRow({ user, onPick }) {
  return (
    <button onClick={() => onPick(user)}
      className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-[#F8F9FF] dark:hover:bg-[#1a1a2e] border-b border-[#E2E6F0] dark:border-[#272A38]">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
        {initials(user.name)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF] truncate">{user.name}</span>
          {user.isVerified && <BadgeCheck size={12} className="text-indigo-500" />}
        </div>
        <div className="text-xs text-[#8890A8] truncate">
          {user.jobRole ? `${user.jobRole}${user.company ? ` · ${user.company}` : ''}` : (user.college || '')}
        </div>
      </div>
    </button>
  );
}

// ── Profile modal (lightweight; reuses peer card data) ──────────────────────

function ProfilePeek({ user, onClose, onBlock }) {
  if (!user) return null;
  return (
    <div onClick={onClose}
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div onClick={e => e.stopPropagation()}
        className="bg-white dark:bg-[#13131f] rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] max-w-md w-full p-6 space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-2xl font-bold">
            {initials(user.name)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <h3 className="text-lg font-bold text-[#07090f] dark:text-[#F0F2FF]">{user.name}</h3>
              {user.isVerified && <BadgeCheck size={16} className="text-indigo-500" />}
            </div>
            <p className="text-sm text-[#3d4468] dark:text-[#8890A8]">
              {user.jobRole ? `${user.jobRole}${user.company ? ` at ${user.company}` : ''}` : (user.college || '—')}
            </p>
            {user.gradYear && <p className="text-xs text-[#8890A8] mt-0.5">Class of {user.gradYear}</p>}
          </div>
          <button onClick={onClose} className="text-[#8890A8] hover:text-[#07090f] dark:hover:text-white">
            <X size={18} />
          </button>
        </div>
        {user.bio && <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">{user.bio}</p>}
        <div className="flex gap-2 pt-2">
          <button onClick={onBlock}
            className="flex-1 py-2 rounded-xl border border-amber-500/30 text-amber-600 text-sm font-semibold hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors flex items-center justify-center gap-1">
            <UserX size={14} /> Block
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function Messages() {
  const activeChatId  = useCommunityStore(s => s.activeChatId);
  const setActiveChat = useCommunityStore(s => s.setActiveChat);
  const startDM       = useCommunityStore(s => s.startDM);
  const blockUser     = useUsersStore(s => s.block);
  const [search, setSearch] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const target = searchParams.get('chat');
    if (target && target !== activeChatId) {
      setActiveChat(target);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, activeChatId, setActiveChat, setSearchParams]);

  async function handlePick(user) {
    setPickerOpen(false);
    const id = await startDM(user.id);
    if (id) setActiveChat(id);
  }

  return (
    <div className="space-y-4 h-[calc(100vh-130px)] flex flex-col">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Messages</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">
          Chat with seniors and peers, and join company prep channels
        </p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-[320px_1fr] rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#0a0a14] overflow-hidden min-h-0">
        <div className={`border-r border-[#E2E6F0] dark:border-[#272A38] ${activeChatId ? 'hidden md:block' : 'block'}`}>
          <ConversationList
            onSelect={setActiveChat}
            activeId={activeChatId}
            search={search}
            setSearch={setSearch}
            onNewChat={() => setPickerOpen(true)}
          />
        </div>

        <div className={`${activeChatId ? 'block' : 'hidden md:block'}`}>
          <ChatWindow
            chatId={activeChatId}
            onBack={() => setActiveChat(null)}
            onViewProfile={(p) => setProfile(p)}
          />
        </div>
      </div>

      {pickerOpen && <NewChatPicker onClose={() => setPickerOpen(false)} onPick={handlePick} />}
      {profile && (
        <ProfilePeek
          user={profile}
          onClose={() => setProfile(null)}
          onBlock={() => {
            if (!confirm(`Block ${profile.name}?`)) return;
            blockUser(profile.id);
            setProfile(null);
          }}
        />
      )}
    </div>
  );
}
