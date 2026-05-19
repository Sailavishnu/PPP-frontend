import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, Hash, ArrowLeft, Search, BadgeCheck } from 'lucide-react';
import { COMMUNITY_MEMBERS, MOCK_COMPANIES } from '../../data/mockData';
import { useCommunityStore } from '../../store/communityStore';
import { useAuthStore } from '../../store/authStore';

const EMPTY_MESSAGES = [];

const memberById = (id) => COMMUNITY_MEMBERS.find(m => m.id === id);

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

function getConversationMeta(conv) {
  if (conv.type === 'group') {
    const company = MOCK_COMPANIES.find(c => c.id === conv.company);
    return {
      title: `#${conv.name}`,
      subtitle: `${conv.members.length} members`,
      color: company?.color || '#6366f1',
      letter: '#',
      isGroup: true,
    };
  }
  const peer = memberById(conv.peerId);
  return {
    title: peer?.name || 'Unknown',
    subtitle: peer?.role || '',
    color: '#6366f1',
    letter: peer?.avatar || '?',
    isGroup: false,
    verified: peer?.verified,
  };
}

// ── Conversation list (sidebar) ───────────────────────────────────────────────

function ConversationList({ onSelect, activeId, search, setSearch }) {
  const conversations = useCommunityStore(s => s.conversations);
  const messages      = useCommunityStore(s => s.messages);

  // Sort by most recent message
  const sorted = [...conversations].sort((a, b) => {
    const aMsgs = messages[a.id] || [];
    const bMsgs = messages[b.id] || [];
    const aTime = aMsgs.length ? new Date(aMsgs[aMsgs.length - 1].createdAt).getTime() : 0;
    const bTime = bMsgs.length ? new Date(bMsgs[bMsgs.length - 1].createdAt).getTime() : 0;
    return bTime - aTime;
  });

  const filtered = sorted.filter(c => {
    if (!search.trim()) return true;
    const meta = getConversationMeta(c);
    return meta.title.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="h-full flex flex-col">
      {/* Search */}
      <div className="p-3 border-b border-[#E2E6F0] dark:border-[#272A38]">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8890A8]" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search conversations…"
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] text-sm outline-none focus:border-indigo-500" />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 && (
          <div className="text-center py-8 text-xs text-[#8890A8]">No conversations match.</div>
        )}
        {filtered.map(c => {
          const meta = getConversationMeta(c);
          const msgs = messages[c.id] || [];
          const last = msgs[msgs.length - 1];
          const isActive = c.id === activeId;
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
                    {last ? `${last.authorId === 'me' ? 'You: ' : ''}${last.body}` : meta.subtitle}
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

// ── Chat window ───────────────────────────────────────────────────────────────

function ChatWindow({ chatId, onBack }) {
  const conversation = useCommunityStore(s => s.conversations.find(c => c.id === chatId));
  const messages     = useCommunityStore(s => s.messages[chatId]) ?? EMPTY_MESSAGES;
  const sendMessage  = useCommunityStore(s => s.sendMessage);
  const loadMessages = useCommunityStore(s => s.loadMessages);
  const myId         = useAuthStore(s => s.user?.id);
  const [text, setText] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (!chatId) return;
    loadMessages(chatId);
    const t = setInterval(() => loadMessages(chatId), 5000);
    return () => clearInterval(t);
  }, [chatId, loadMessages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  if (!conversation) {
    return (
      <div className="h-full flex items-center justify-center text-center p-8">
        <div className="space-y-2">
          <div className="text-4xl">💬</div>
          <p className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">Select a conversation</p>
          <p className="text-xs text-[#8890A8]">Pick a group or DM from the sidebar to start chatting.</p>
        </div>
      </div>
    );
  }

  const meta = getConversationMeta(conversation);

  function handleSend() {
    if (!text.trim()) return;
    sendMessage(chatId, text.trim());
    setText('');
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-3 border-b border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f]">
        <button onClick={onBack} className="md:hidden text-[#3d4468] dark:text-[#8890A8]">
          <ArrowLeft size={18} />
        </button>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
          style={{ background: meta.color }}>
          {meta.isGroup ? <Hash size={16} /> : meta.letter}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF] truncate">{meta.title}</span>
            {meta.verified && <BadgeCheck size={13} className="text-indigo-500" />}
          </div>
          <div className="text-xs text-[#8890A8]">{meta.subtitle}</div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAFBFF] dark:bg-[#0a0a14]">
        {messages.length === 0 && (
          <div className="text-center text-xs text-[#8890A8] py-8">No messages yet — say hi!</div>
        )}
        {messages.map((m, i) => {
          const isMe   = m.authorId === 'me' || String(m.authorId) === String(myId);
          const author = memberById(m.authorId);
          const prev   = messages[i - 1];
          const showAuthor = !isMe && meta.isGroup && (!prev || prev.authorId !== m.authorId);
          return (
            <div key={m.id} className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
              {!isMe && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {author?.avatar || '?'}
                </div>
              )}
              <div className={`max-w-[75%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                {showAuthor && <span className="text-xs text-[#8890A8] mb-0.5 px-2">{author?.name}</span>}
                <div className={`rounded-2xl px-3.5 py-2 text-sm leading-relaxed
                  ${isMe
                    ? 'bg-indigo-600 text-white rounded-br-sm'
                    : 'bg-white dark:bg-[#13131f] border border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#c8cce0] rounded-bl-sm'}`}>
                  {m.body}
                </div>
                <span className="text-[10px] text-[#8890A8] mt-0.5 px-2">{formatTime(m.createdAt)}</span>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Input */}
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

// ── Messages (main) ───────────────────────────────────────────────────────────

export default function Messages() {
  const activeChatId  = useCommunityStore(s => s.activeChatId);
  const setActiveChat = useCommunityStore(s => s.setActiveChat);
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  // Auto-open chat when navigated to with ?chat=<id> (from notifications)
  useEffect(() => {
    const target = searchParams.get('chat');
    if (target && target !== activeChatId) {
      setActiveChat(target);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, activeChatId, setActiveChat, setSearchParams]);

  function handleSelect(id) {
    setActiveChat(id);
  }

  return (
    <div className="space-y-4 h-[calc(100vh-130px)] flex flex-col">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Messages</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">
          Chat with seniors and join company-specific prep channels
        </p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-[320px_1fr] rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#0a0a14] overflow-hidden min-h-0">
        {/* Sidebar — hidden on mobile when chat active */}
        <div className={`border-r border-[#E2E6F0] dark:border-[#272A38] ${activeChatId ? 'hidden md:block' : 'block'}`}>
          <ConversationList onSelect={handleSelect} activeId={activeChatId} search={search} setSearch={setSearch} />
        </div>

        {/* Chat window — hidden on mobile when no chat */}
        <div className={`${activeChatId ? 'block' : 'hidden md:block'}`}>
          <ChatWindow chatId={activeChatId} onBack={() => setActiveChat(null)} />
        </div>
      </div>
    </div>
  );
}
