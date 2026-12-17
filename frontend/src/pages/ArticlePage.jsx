import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import ArticleBody from "../components/blog/ArticleBody";
import Avatar from "../components/ui/Avatar";
import ConfirmModal from "../components/ui/ConfirmModal";
import CoverImage from "../components/ui/CoverImage";
import Message from "../components/ui/Message";
import { PageSkeleton } from "../components/ui/Skeleton";
import { authorName, formatDate, isAuthor } from "../lib/blog";
import { selectAuth } from "../store/authSlice";
import { deleteBlog, fetchBlog, selectBlogs } from "../store/blogsSlice";
import NotFoundPage from "./NotFoundPage";

const ArticlePage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current: blog, currentError } = useSelector(selectBlogs);
  const { user } = useSelector(selectAuth);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    dispatch(fetchBlog(id));
  }, [dispatch, id]);

  if (currentError?.status === 404) return <NotFoundPage />;
  if (currentError) {
    return (
      <Message
        title="This article didn’t load"
        action={
          <button type="button" className="btn-primary" onClick={() => dispatch(fetchBlog(id))}>
            Try again
          </button>
        }
      >
        {currentError.message}
      </Message>
    );
  }
  if (blog?._id !== id) return <PageSkeleton />;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await dispatch(deleteBlog(id)).unwrap();
      toast.success("Article deleted");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
      setIsDeleting(false);
    }
  };

  return (
    <article className="page-narrow py-10">
      <Link to="/" className="text-sm text-muted hover:text-ink">
        ← All stories
      </Link>

      <header className="mt-8 space-y-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          {blog.category} · {blog.readTime}
        </p>
        <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{blog.title}</h1>
        {blog.subtitle && <p className="font-serif text-xl italic text-muted">{blog.subtitle}</p>}

        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-ink py-3">
          <div className="flex items-center gap-3">
            <Avatar user={blog.user} className="h-10 w-10 text-base" />
            <div className="text-sm">
              <p className="font-semibold">{authorName(blog)}</p>
              <p className="text-muted">{formatDate(blog.createdAt)}</p>
            </div>
          </div>
          {isAuthor(blog, user) && (
            <div className="flex gap-3">
              <Link to={`/posts/${id}/edit`} className="btn-secondary">
                Edit
              </Link>
              <button type="button" onClick={() => setIsConfirming(true)} className="btn-danger">
                Delete
              </button>
            </div>
          )}
        </div>
      </header>

      {blog.imageUrl && <CoverImage blog={blog} className="my-8 aspect-[16/9] w-full" />}
      <div className="mt-8">
        <ArticleBody content={blog.content} />
      </div>

      {isConfirming && (
        <ConfirmModal
          title="Delete this article?"
          message="This removes it for every reader and cannot be undone."
          confirmText="Delete article"
          isBusy={isDeleting}
          onConfirm={handleDelete}
          onCancel={() => setIsConfirming(false)}
        />
      )}
    </article>
  );
};

export default ArticlePage;
