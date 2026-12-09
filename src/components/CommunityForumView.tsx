import { FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Heart,
  MessageCircle,
  Plus,
  QrCode,
  Send,
  Share2,
} from 'lucide-react';
import { AuthUser, CommunityMaterial, ForumPost, GradeLevel, QrPayload } from '../types';

interface CommunityForumViewProps {
  mode: 'community' | 'forum';
  user: AuthUser;
  materials: CommunityMaterial[];
  posts: ForumPost[];
  onAddMaterial: (mat: Omit<CommunityMaterial, 'id' | 'likes' | 'downloads' | 'createdAt' | 'shareCode'>) => void;
  onLikeMaterial: (id: string) => void;
  onDownloadMaterial: (id: string) => void;
  onAddPost: (post: Omit<ForumPost, 'id' | 'createdAt' | 'solved' | 'likes' | 'replies'>) => void;
  onReplyPost: (postId: string, content: string) => void;
  onToggleSolved: (postId: string) => void;
  onShareQr: (payload: QrPayload) => void;
}

export default function CommunityForumView({
  mode,
  user,
  materials,
  posts,
  onAddMaterial,
  onLikeMaterial,
  onDownloadMaterial,
  onAddPost,
  onReplyPost,
  onToggleSolved,
  onShareQr,
}: CommunityForumViewProps) {
  // Material Form State
  const [showMatForm, setShowMatForm] = useState(false);
  const [matTitle, setMatTitle] = useState('');
  const [matGrade, setMatGrade] = useState<GradeLevel | 'Tümü'>(5);
  const [matCat, setMatCat] = useState<CommunityMaterial['category']>('Etkinlik Kağıdı');
  const [matDesc, setMatDesc] = useState('');
  const [matSummary, setMatSummary] = useState('');
  const [matGradeFilter, setMatGradeFilter] = useState<GradeLevel | 'Hepsi'>('Hepsi');

  // Forum Form State
  const [showPostForm, setShowPostForm] = useState(false);
  const [postTitle, setPostTitle] = useState('');
  const [postCategory, setPostCategory] = useState<ForumPost['category']>('Maarif Modeli');
  const [postContent, setPostContent] = useState('');
  const [forumFilter, setForumFilter] = useState<ForumPost['category'] | 'Tümü'>('Tümü');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const filteredMaterials = useMemo(() => {
    if (matGradeFilter === 'Hepsi') return materials;
    return materials.filter((m) => m.grade === matGradeFilter || m.grade === 'Tümü');
  }, [materials, matGradeFilter]);

  const filteredPosts = useMemo(() => {
    if (forumFilter === 'Tümü') return posts;
    return posts.filter((p) => p.category === forumFilter);
  }, [posts, forumFilter]);

  const handleMaterialSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!matTitle.trim() || !matDesc.trim()) return;
    onAddMaterial({
      title: matTitle.trim(),
      author: `${user.name} · ${user.role === 'teacher' ? 'Bilişim Öğretmeni' : 'Öğrenci'}`,
      grade: matGrade,
      category: matCat,
      description: matDesc.trim(),
      contentSummary: matSummary.trim() || 'Sınıf içi uygulama materyali ve rehber notları.',
    });
    setMatTitle('');
    setMatDesc('');
    setMatSummary('');
    setShowMatForm(false);
  };

  const handlePostSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postContent.trim()) return;
    onAddPost({
      title: postTitle.trim(),
      author: user.name,
      category: postCategory,
      content: postContent.trim(),
    });
    setPostTitle('');
    setPostContent('');
    setShowPostForm(false);
  };

  const handleExportMaterialText = (mat: CommunityMaterial) => {
    onDownloadMaterial(mat.id);
    const text = `BİLİŞİMPUSULA TOPLULUK MATERYALİ\nKod: ${mat.shareCode}\nBaşlık: ${mat.title}\nYazar: ${mat.author}\nSınıf: ${mat.grade}\nKategori: ${mat.category}\n\nAçıklama:\n${mat.description}\n\nİçerik Özeti:\n${mat.contentSummary}\n`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${mat.shareCode.toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (mode === 'community') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Öğretmen Materyal Paylaşım Topluluğu
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Ders planı, etkinlik kağıdı, kod projesi ve Maarif sınav örneklerini paylaşın; QR kodla öğrencilere veya zümrelere aktarın.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowMatForm((v) => !v)}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>{showMatForm ? 'Formu Kapat' : 'Yeni Materyal Paylaş'}</span>
          </button>
        </div>

        {showMatForm && (
          <form
            onSubmit={handleMaterialSubmit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Topluluğa Materyal Ekle
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Materyal Başlığı
                </label>
                <input
                  type="text"
                  required
                  value={matTitle}
                  onChange={(e) => setMatTitle(e.target.value)}
                  placeholder="Örn: 6. Sınıf Scratch Labirent Oyunu Etkinlik Kağıdı"
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Sınıf
                  </label>
                  <select
                    value={matGrade}
                    onChange={(e) =>
                      setMatGrade(
                        e.target.value === 'Tümü'
                          ? 'Tümü'
                          : (Number(e.target.value) as GradeLevel)
                      )
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    <option value={5}>5. Sınıf</option>
                    <option value={6}>6. Sınıf</option>
                    <option value={7}>7. Sınıf</option>
                    <option value={8}>8. Sınıf</option>
                    <option value="Tümü">Tümü</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Tür
                  </label>
                  <select
                    value={matCat}
                    onChange={(e) => setMatCat(e.target.value as CommunityMaterial['category'])}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    <option value="Ders Planı">Ders Planı</option>
                    <option value="Etkinlik Kağıdı">Etkinlik Kağıdı</option>
                    <option value="Kod Projesi">Kod Projesi</option>
                    <option value="Sunum">Sunum</option>
                    <option value="Sınav">Sınav</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Açıklama ve Kazanım Bağlantısı
              </label>
              <textarea
                rows={2}
                required
                value={matDesc}
                onChange={(e) => setMatDesc(e.target.value)}
                placeholder="Sınıfta nasıl uygulanacağını kısaca özetleyin..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                İçerik Özeti / Adımlar
              </label>
              <input
                type="text"
                value={matSummary}
                onChange={(e) => setMatSummary(e.target.value)}
                placeholder="Örn: 2 ders saati · Örnek kod + öğrenci çalışma yaprağı"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowMatForm(false)}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Paylaş
              </button>
            </div>
          </form>
        )}

        {/* Grade Filter */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
          {(['Hepsi', 5, 6, 7, 8] as const).map((g) => (
            <button
              key={String(g)}
              type="button"
              onClick={() => setMatGradeFilter(g)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                matGradeFilter === g
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {g === 'Hepsi' ? 'Tüm Materyaller' : `${g}. Sınıf`}
            </button>
          ))}
        </div>

        {/* Material Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {filteredMaterials.map((mat) => (
            <article
              key={mat.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {mat.grade === 'Tümü' ? 'Tüm Sınıflar' : `${mat.grade}. Sınıf`} · {mat.category} ·{' '}
                    <span className="font-mono">{mat.shareCode}</span>
                  </span>
                  <span>{mat.createdAt}</span>
                </div>

                <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {mat.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-blue-700 dark:text-blue-400">
                  {mat.author}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {mat.description}
                </p>
                <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                  {mat.contentSummary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => onLikeMaterial(mat.id)}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Heart className="h-3.5 w-3.5 text-rose-500" />
                    <span className="font-mono tabular-nums">{mat.likes}</span>
                  </button>
                  <span className="font-mono text-slate-500 tabular-nums">
                    {mat.downloads} indirme
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onShareQr({
                        title: mat.title,
                        subtitle: `${mat.author} · ${mat.shareCode}`,
                        url: `${window.location.origin}${window.location.pathname}#material-${mat.shareCode}`,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    <span>QR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportMaterialText(mat)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-700 dark:hover:bg-blue-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>İndir</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // FORUM MODE
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Etkileşimli Bilişim Öğretmenleri Forumu
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Maarif Modeli uygulamaları, robotik laboratuvar çözümleri, sınıf yönetimi ve ölçme değerlendirme üzerine deneyim paylaşın.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowPostForm((v) => !v)}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>{showPostForm ? 'Vazgeç' : 'Yeni Başlık Aç'}</span>
        </button>
      </div>

      {showPostForm && (
        <form
          onSubmit={handlePostSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Yeni Forum Tartışması Başlat
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Konu Başlığı
              </label>
              <input
                type="text"
                required
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="Sorunuzu veya paylaşmak istediğiniz deneyimi yazın..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Kategori
              </label>
              <select
                value={postCategory}
                onChange={(e) => setPostCategory(e.target.value as ForumPost['category'])}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                <option value="Maarif Modeli">Maarif Modeli</option>
                <option value="Robotik & Kodlama">Robotik & Kodlama</option>
                <option value="Yapay Zeka">Yapay Zeka</option>
                <option value="Sınıf Yönetimi">Sınıf Yönetimi</option>
                <option value="Ölçme & Sınav">Ölçme & Sınav</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              İçerik
            </label>
            <textarea
              rows={3}
              required
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder="Detayları paylaşın..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Konuyu Yayınla
            </button>
          </div>
        </form>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
        {(
          ['Tümü', 'Maarif Modeli', 'Robotik & Kodlama', 'Yapay Zeka', 'Sınıf Yönetimi', 'Ölçme & Sınav'] as const
        ).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setForumFilter(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
              forumFilter === cat
                ? 'bg-blue-700 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Threads */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                {post.category} · {post.author} · {post.createdAt}
              </span>
              <div className="flex items-center gap-3">
                {post.solved && (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Çözüldü</span>
                  </span>
                )}
                {user.role === 'teacher' && (
                  <button
                    type="button"
                    onClick={() => onToggleSolved(post.id)}
                    className="text-xs font-medium text-blue-700 hover:underline dark:text-blue-400"
                  >
                    {post.solved ? 'Çözümü Kaldır' : 'Çözüldü İşaretle'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onShareQr({
                      title: post.title,
                      subtitle: `${post.category} · ${post.author}`,
                      url: `${window.location.origin}${window.location.pathname}#forum-${post.id}`,
                    })
                  }
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-blue-700 dark:text-slate-300"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>QR</span>
                </button>
              </div>
            </div>

            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
              {post.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {post.content}
            </p>

            {/* Replies */}
            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Yanıtlar ({post.replies.length})</span>
              </p>

              {post.replies.map((rep) => (
                <div
                  key={rep.id}
                  className="rounded-xl bg-slate-50 p-3.5 text-sm dark:bg-slate-950"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-slate-900 dark:text-slate-200">
                      {rep.author} ({rep.role === 'teacher' ? 'Öğretmen' : 'Öğrenci'})
                    </span>
                    <span>{rep.createdAt}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {rep.content}
                  </p>
                </div>
              ))}

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={replyDrafts[post.id] || ''}
                  onChange={(e) =>
                    setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                  }
                  placeholder="Yanıtınızı yazın..."
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    const txt = (replyDrafts[post.id] || '').trim();
                    if (!txt) return;
                    onReplyPost(post.id, txt);
                    setReplyDrafts((prev) => ({ ...prev, [post.id]: '' }));
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Gönder</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
