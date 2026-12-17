import { authorName, formatDate } from "../../lib/blog";

const StoryMeta = ({ blog }) => (
  <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted">
    <span className="font-semibold uppercase tracking-wider text-accent">{blog.category}</span>
    <span aria-hidden="true">/</span>
    <span>{authorName(blog)}</span>
    <span aria-hidden="true">/</span>
    <span>{formatDate(blog.createdAt)}</span>
    <span aria-hidden="true">/</span>
    <span>{blog.readTime}</span>
  </p>
);

export default StoryMeta;
