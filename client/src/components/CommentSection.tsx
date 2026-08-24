import React, { useMemo, useState } from 'react';
import { Heart, LoaderCircle, MessageCircle, Pencil, Reply, Send, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { trpc } from '@/lib/trpc';

const COMMENT_AUTHOR_STORAGE_KEY = 'travel-shimla-comment-author-token';

type CommentIdentity = { token: string; name: string };
type DiscussionComment = {
  id: number;
  parentId: number | null;
  authorName: string;
  body: string;
  likes: number;
  deleted: boolean;
  isAuthor: boolean;
  createdAt: Date | string;
};

function getCommentIdentity(): CommentIdentity {
  if (typeof window === 'undefined') return { token: '', name: '' };
  try {
    const saved = window.localStorage.getItem(COMMENT_AUTHOR_STORAGE_KEY);
    if (saved) return JSON.parse(saved) as CommentIdentity;
    const identity = { token: window.crypto.randomUUID(), name: '' };
    window.localStorage.setItem(COMMENT_AUTHOR_STORAGE_KEY, JSON.stringify(identity));
    return identity;
  } catch {
    return { token: window.crypto.randomUUID(), name: '' };
  }
}

function formatCommentDate(value: Date | string) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

function avatarInitial(name: string) {
  return name.trim().charAt(0).toUpperCase() || '?';
}

export function CommentSection({ threadKey = 'community-gallery' }: { threadKey?: string }) {
  const [identity, setIdentity] = useState(getCommentIdentity);
  const [name, setName] = useState(identity.name);
  const [body, setBody] = useState('');
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [editBody, setEditBody] = useState('');
  const [removingId, setRemovingId] = useState<number | null>(null);
  const [likedIds, setLikedIds] = useState<Set<number>>(() => new Set());
  const utils = trpc.useUtils();
  const { data: comments = [], isLoading, isError } = trpc.comments.list.useQuery({ threadKey, authorToken: identity.token || undefined });
  const refresh = () => utils.comments.list.invalidate({ threadKey, authorToken: identity.token || undefined });
  const createComment = trpc.comments.create.useMutation({ onSuccess: refresh });
  const updateComment = trpc.comments.update.useMutation({ onSuccess: () => { setEditId(null); setEditBody(''); refresh(); } });
  const deleteComment = trpc.comments.delete.useMutation({ onSuccess: refresh });
  const likeComment = trpc.comments.like.useMutation({ onSuccess: refresh });

  const replyMap = useMemo(() => {
    const map = new Map<number, DiscussionComment[]>();
    (comments as DiscussionComment[]).forEach(comment => {
      if (comment.parentId) map.set(comment.parentId, [...(map.get(comment.parentId) ?? []), comment]);
    });
    return map;
  }, [comments]);
  const rootComments = useMemo(() => (comments as DiscussionComment[]).filter(comment => !comment.parentId), [comments]);

  const persistName = (nextName: string) => {
    const nextIdentity = { ...identity, name: nextName.trim() };
    setIdentity(nextIdentity);
    try { window.localStorage.setItem(COMMENT_AUTHOR_STORAGE_KEY, JSON.stringify(nextIdentity)); } catch { /* Browser storage can be unavailable. */ }
  };

  const submitComment = (parentId?: number) => {
    const normalizedName = name.trim();
    const normalizedBody = body.trim();
    if (!normalizedName || !normalizedBody || !identity.token) return;
    persistName(normalizedName);
    createComment.mutate({ threadKey, parentId, authorName: normalizedName, authorToken: identity.token, body: normalizedBody });
    setBody('');
    setReplyTo(null);
  };

  const handleLike = (commentId: number) => {
    if (likedIds.has(commentId) || likeComment.isPending) return;
    setLikedIds(current => new Set(current).add(commentId));
    likeComment.mutate({ id: commentId }, { onError: () => setLikedIds(current => { const next = new Set(current); next.delete(commentId); return next; }) });
  };

  const handleDelete = (commentId: number) => {
    if (removingId || !window.confirm('Delete this comment?')) return;
    setRemovingId(commentId);
    window.setTimeout(() => {
      deleteComment.mutate({ id: commentId, authorToken: identity.token }, { onSettled: () => setRemovingId(null) });
    }, 180);
  };

  const renderComposer = (parentId?: number) => (
    <div className="animate-in fade-in slide-in-from-top-2 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 duration-200 motion-reduce:animate-none">
      <div className="grid gap-3 sm:grid-cols-[minmax(0,180px)_1fr]">
        <Input aria-label="Your name" value={name} onChange={event => setName(event.target.value)} maxLength={80} placeholder="Your name" className="min-h-11 bg-white" />
        <Textarea aria-label={parentId ? 'Write a reply' : 'Write a comment'} value={body} onChange={event => setBody(event.target.value)} maxLength={2000} placeholder={parentId ? 'Write a thoughtful reply…' : 'Share a helpful thought or question…'} className="min-h-24 resize-y bg-white" />
      </div>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">Your name and comment are required. You can edit or delete your own comments from this browser.</p>
        <div className="flex gap-2 sm:shrink-0">
          {parentId && <Button type="button" variant="ghost" size="sm" className="min-h-10" onClick={() => { setReplyTo(null); setBody(''); }}>Cancel</Button>}
          <Button type="button" size="sm" className="min-h-10" disabled={!name.trim() || !body.trim() || createComment.isPending} onClick={() => submitComment(parentId)}><Send className="mr-1.5 h-4 w-4" />{createComment.isPending ? 'Posting…' : parentId ? 'Post Reply' : 'Post Comment'}</Button>
        </div>
      </div>
    </div>
  );

  const renderComment = (comment: DiscussionComment, depth = 0): React.ReactNode => {
    const isEditing = editId === comment.id;
    const replies = replyMap.get(comment.id) ?? [];
    return (
      <article key={comment.id} className={`animate-in fade-in slide-in-from-bottom-2 rounded-2xl border bg-card p-4 transition-all duration-200 motion-reduce:animate-none sm:p-5 ${removingId === comment.id ? '-translate-y-1 opacity-0' : 'translate-y-0 opacity-100'} ${depth ? 'border-emerald-100' : 'border-border shadow-sm'}`} aria-label={`Comment from ${comment.authorName}`}>
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-800" aria-hidden="true">{avatarInitial(comment.authorName)}</div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-1 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">
              <div className="flex min-w-0 items-center gap-2"><h3 className="break-words font-semibold text-foreground">{comment.authorName}</h3>{comment.authorName === 'Travel Shimla Team' && <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800">Starter note</span>}</div>
              <time className="text-xs text-muted-foreground" dateTime={new Date(comment.createdAt).toISOString()}>{formatCommentDate(comment.createdAt)}</time>
            </div>
            {comment.deleted ? <p className="mt-3 text-sm italic text-muted-foreground">This comment has been removed.</p> : isEditing ? (
              <div className="mt-3 space-y-2"><Textarea aria-label="Edit comment" value={editBody} onChange={event => setEditBody(event.target.value)} className="min-h-24" maxLength={2000} /><div className="flex gap-2"><Button size="sm" className="min-h-10" disabled={!editBody.trim() || updateComment.isPending} onClick={() => updateComment.mutate({ id: comment.id, authorToken: identity.token, body: editBody.trim() })}>Save</Button><Button size="sm" variant="ghost" className="min-h-10" onClick={() => { setEditId(null); setEditBody(''); }}>Cancel</Button></div></div>
            ) : <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-foreground/85">{comment.body}</p>}
            {!comment.deleted && !isEditing && <div className="mt-4 flex flex-wrap items-center gap-1 border-t border-border pt-3"><Button type="button" size="sm" variant="ghost" className="min-h-10 gap-1.5" onClick={() => handleLike(comment.id)} disabled={likedIds.has(comment.id) || likeComment.isPending} aria-pressed={likedIds.has(comment.id)}><Heart className={`h-4 w-4 ${likedIds.has(comment.id) ? 'fill-current text-rose-500' : ''}`} />{comment.likes}</Button><Button type="button" size="sm" variant="ghost" className="min-h-10 gap-1.5" onClick={() => { setReplyTo(comment.id); setBody(''); }}><Reply className="h-4 w-4" />Reply</Button>{comment.isAuthor && <><Button type="button" size="sm" variant="ghost" className="min-h-10 gap-1.5" onClick={() => { setEditId(comment.id); setEditBody(comment.body); }}><Pencil className="h-4 w-4" />Edit</Button><Button type="button" size="sm" variant="ghost" className="min-h-10 gap-1.5 text-destructive hover:text-destructive" disabled={deleteComment.isPending || removingId === comment.id} onClick={() => handleDelete(comment.id)}><Trash2 className="h-4 w-4" />Delete</Button></>}</div>}
          </div>
        </div>
        {replyTo === comment.id && <div className="ml-5 mt-4 border-l-2 border-emerald-200 pl-4 sm:ml-13">{renderComposer(comment.id)}</div>}
        {replies.length > 0 && <div className="ml-5 mt-4 space-y-3 border-l-2 border-emerald-100 pl-4 sm:ml-13">{replies.map(reply => renderComment(reply, depth + 1))}</div>}
      </article>
    );
  };

  return (
    <section aria-labelledby="community-comments-heading" className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex items-center gap-2 text-emerald-700"><MessageCircle className="h-5 w-5" aria-hidden="true" /><p className="text-xs font-semibold uppercase tracking-[0.16em]">Community discussion</p></div><h2 id="community-comments-heading" className="mt-1 font-serif text-2xl font-bold text-foreground">Share a thought</h2><p className="mt-1 text-sm text-muted-foreground">Ask questions, exchange tips, and reply to fellow visitors.</p></div><span className="text-sm font-medium text-muted-foreground" aria-live="polite">{comments.length} {comments.length === 1 ? 'comment' : 'comments'}</span></div>
      {renderComposer()}
      <div className="mt-5 space-y-3">{isLoading ? <div className="flex min-h-28 items-center justify-center text-sm text-muted-foreground"><LoaderCircle className="mr-2 h-4 w-4 animate-spin" />Loading discussion…</div> : isError ? <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">Comments are temporarily unavailable. Please try again shortly.</p> : rootComments.length ? rootComments.map(comment => renderComment(comment)) : <div className="rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/40 px-5 py-10 text-center"><MessageCircle className="mx-auto h-7 w-7 text-emerald-700" aria-hidden="true" /><p className="mt-3 font-medium text-foreground">Start the conversation</p><p className="mt-1 text-sm text-muted-foreground">There are no comments yet. Be the first to add a helpful note or question.</p></div>}</div>
    </section>
  );
}
