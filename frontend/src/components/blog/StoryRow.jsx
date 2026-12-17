import { Link } from "react-router-dom";
import CoverImage from "../ui/CoverImage";
import StoryMeta from "./StoryMeta";

const StoryRow = ({ blog, actions }) => (
  <article className="flex items-start gap-4 py-8 sm:gap-8">
    <div className="min-w-0 flex-1 space-y-2">
      <StoryMeta blog={blog} />
      <Link to={`/posts/${blog._id}`} className="group block">
        <h3 className="font-display text-xl font-bold leading-snug group-hover:underline decoration-mark decoration-4 underline-offset-4 sm:text-2xl">
          {blog.title}
        </h3>
        <p className="mt-1 font-serif text-muted line-clamp-2">{blog.subtitle || blog.excerpt}</p>
      </Link>
      {actions}
    </div>
    <Link to={`/posts/${blog._id}`} tabIndex={-1} aria-hidden="true" className="shrink-0">
      <CoverImage blog={blog} folded className="h-24 w-24 sm:h-32 sm:w-48" />
    </Link>
  </article>
);

export default StoryRow;
