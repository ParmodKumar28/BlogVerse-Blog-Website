import { Link } from "react-router-dom";
import CoverImage from "../ui/CoverImage";
import StoryMeta from "./StoryMeta";

const LeadStory = ({ blog }) => (
  <article className="border-b border-ink pb-10">
    <Link to={`/posts/${blog._id}`} className="group grid gap-6 md:grid-cols-5 md:gap-10">
      <CoverImage blog={blog} folded className="aspect-[4/3] h-full w-full md:col-span-3" />
      <div className="flex flex-col justify-center gap-4 md:col-span-2">
        <StoryMeta blog={blog} />
        <h2 className="font-display text-3xl font-extrabold leading-tight group-hover:underline decoration-mark decoration-4 underline-offset-4 sm:text-5xl">
          {blog.title}
        </h2>
        <p className="font-serif text-lg text-muted line-clamp-4">{blog.subtitle || blog.excerpt}</p>
      </div>
    </Link>
  </article>
);

export default LeadStory;
