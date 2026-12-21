import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import StoryRow from "../components/blog/StoryRow";
import Avatar from "../components/ui/Avatar";
import ConfirmModal from "../components/ui/ConfirmModal";
import Message from "../components/ui/Message";
import { StoryListSkeleton } from "../components/ui/Skeleton";
import { formatDate, isAuthor } from "../lib/blog";
import { selectAuth, updateProfile } from "../store/authSlice";
import { deleteBlog, fetchBlogs, selectBlogs } from "../store/blogsSlice";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(selectAuth);
  const { items, status, error } = useSelector(selectBlogs);
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  const stories = items.filter((blog) => isAuthor(blog, user));
  const isLoading = !items.length && (status === "idle" || status === "loading");

  const handleFile = async (event) => {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) return toast.error("Image must be 5 MB or smaller");

    const formData = new FormData();
    formData.append("profileImage", file);
    setIsUploading(true);
    try {
      await dispatch(updateProfile(formData)).unwrap();
      toast.success("Photo updated");
    } catch (uploadError) {
      toast.error(uploadError.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await dispatch(deleteBlog(deleteId)).unwrap();
      toast.success("Article deleted");
      setDeleteId(null);
    } catch (deleteError) {
      toast.error(deleteError.message);
    } finally {
      setIsDeleting(false);
    }
  };

  const renderStories = () => {
    if (isLoading) return <StoryListSkeleton />;
    if (status === "failed" && !items.length) return <Message title="Couldn’t load your stories">{error}</Message>;
    if (!stories.length) {
      return (
        <Message title="Your first page is blank" action={<Link to="/posts/new" className="btn-primary">Start writing</Link>}>
          Publish something and it will show up here.
        </Message>
      );
    }
    return (
      <div className="divide-y divide-line">
        {stories.map((blog) => (
          <StoryRow
            key={blog._id}
            blog={blog}
            actions={
              <div className="flex gap-4 pt-1 text-sm font-semibold">
                <Link to={`/posts/${blog._id}/edit`} className="hover:underline">
                  Edit
                </Link>
                <button type="button" onClick={() => setDeleteId(blog._id)} className="text-danger hover:underline">
                  Delete
                </button>
              </div>
            }
          />
        ))}
      </div>
    );
  };

  return (
    <div className="page-narrow py-10">
      <header className="flex flex-col gap-5 border-b border-ink pb-8 sm:flex-row sm:items-center sm:gap-6">
        <Avatar user={user} className="h-20 w-20 text-3xl sm:h-24 sm:w-24 sm:text-4xl" />
        <div className="min-w-0 sm:flex-1">
          <h1 className="break-words font-display text-3xl font-extrabold leading-tight sm:text-4xl">{user.username}</h1>
          <p className="break-all text-sm text-muted">{user.email}</p>
          <p className="mt-1 text-sm text-muted">
            Writing here since {formatDate(user.createdAt)} · {stories.length} published
          </p>
        </div>
        <button
          type="button"
          onClick={() => fileInputRef.current.click()}
          disabled={isUploading}
          className="btn-secondary w-full sm:w-auto"
        >
          {isUploading ? "Uploading…" : "Change photo"}
        </button>
        <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={handleFile} />
      </header>

      {renderStories()}

      {deleteId && (
        <ConfirmModal
          title="Delete this article?"
          message="This removes it for every reader and cannot be undone."
          confirmText="Delete article"
          isBusy={isDeleting}
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
};

export default ProfilePage;
