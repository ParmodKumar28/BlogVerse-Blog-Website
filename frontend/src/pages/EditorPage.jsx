import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import ArticleBody from "../components/blog/ArticleBody";
import CoverPicker from "../components/editor/CoverPicker";
import RichTextEditor from "../components/editor/RichTextEditor";
import CoverImage from "../components/ui/CoverImage";
import Message from "../components/ui/Message";
import { PageSkeleton } from "../components/ui/Skeleton";
import { CATEGORIES, countWords, isAuthor, readingTime } from "../lib/blog";
import { selectAuth } from "../store/authSlice";
import { createBlog, fetchBlog, selectBlogs, updateBlog } from "../store/blogsSlice";

const EMPTY_DRAFT = { title: "", subtitle: "", category: "General", imageUrl: "", content: "" };

const EditorForm = ({ blogId, initial }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [draft, setDraft] = useState(initial);
  const [isPreview, setIsPreview] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const setField = (name, value) => setDraft((current) => ({ ...current, [name]: value }));
  const words = countWords(draft.content);
  const hasBody = words > 0 || /<(img|hr)\b/.test(draft.content);
  const canSave = draft.title.trim() && hasBody && !isSaving;

  const handleSave = async () => {
    setIsSaving(true);
    const { title, subtitle, category, imageUrl, content } = draft;
    const data = { title, subtitle, category, imageUrl, content };
    try {
      const { blog } = await dispatch(blogId ? updateBlog({ id: blogId, data }) : createBlog(data)).unwrap();
      toast.success(blogId ? "Changes saved" : "Published");
      navigate(`/posts/${blog._id}`);
    } catch (error) {
      toast.error(error.message);
      setIsSaving(false);
    }
  };

  return (
    <div className="page-narrow space-y-6 py-6">
      <div className="sticky top-16 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-ink bg-paper py-3">
        <span className="text-sm text-muted">
          {words} {words === 1 ? "word" : "words"} · {readingTime(words)}
        </span>
        <div className="flex gap-3">
          <button type="button" onClick={() => setIsPreview((value) => !value)} className="btn-secondary">
            {isPreview ? "Back to writing" : "Preview"}
          </button>
          <button type="button" onClick={handleSave} disabled={!canSave} className="btn-primary">
            {isSaving ? "Saving…" : blogId ? "Save changes" : "Publish"}
          </button>
        </div>
      </div>

      {isPreview && (
        <div className="space-y-5">
          <h1 className="font-display text-4xl font-extrabold">{draft.title || "Untitled"}</h1>
          {draft.subtitle && <p className="font-serif text-xl italic text-muted">{draft.subtitle}</p>}
          {draft.imageUrl && <CoverImage blog={draft} className="aspect-[16/9] w-full" />}
          <ArticleBody content={draft.content} />
        </div>
      )}

      {/* Kept mounted during preview so undo history survives. */}
      <div className={isPreview ? "hidden" : "space-y-6"}>
        <input
          value={draft.title}
          onChange={(e) => setField("title", e.target.value)}
          placeholder="Title"
          aria-label="Title"
          maxLength={150}
          className="w-full bg-transparent font-display text-4xl font-extrabold outline-none placeholder:text-line sm:text-5xl"
        />
        <input
          value={draft.subtitle}
          onChange={(e) => setField("subtitle", e.target.value)}
          placeholder="A one-line summary (optional)"
          aria-label="Subtitle"
          maxLength={250}
          className="w-full bg-transparent font-serif text-xl italic outline-none"
        />

        <fieldset>
          <legend className="label">Topic</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORIES.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={draft.category === name}
                onClick={() => setField("category", name)}
                className={`border px-3 py-1 text-sm ${draft.category === name ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}
              >
                {name}
              </button>
            ))}
          </div>
        </fieldset>

        <CoverPicker category={draft.category} value={draft.imageUrl} onChange={(url) => setField("imageUrl", url)} />
        <RichTextEditor initialValue={initial.content} onChange={(content) => setField("content", content)} />
      </div>
    </div>
  );
};

const EditArticle = ({ id }) => {
  const dispatch = useDispatch();
  const { current: blog, currentError } = useSelector(selectBlogs);
  const { user } = useSelector(selectAuth);

  useEffect(() => {
    dispatch(fetchBlog(id));
  }, [dispatch, id]);

  if (currentError) return <Message title="This article can’t be edited">{currentError.message}</Message>;
  if (blog?._id !== id) return <PageSkeleton />;
  if (!isAuthor(blog, user)) return <Navigate to={`/posts/${id}`} replace />;

  const category = CATEGORIES.includes(blog.category) ? blog.category : "General";
  return <EditorForm blogId={id} initial={{ ...blog, category }} />;
};

const EditorPage = () => {
  const { id } = useParams();
  return id ? <EditArticle id={id} /> : <EditorForm initial={EMPTY_DRAFT} />;
};

export default EditorPage;
