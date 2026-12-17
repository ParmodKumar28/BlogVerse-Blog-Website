import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import LeadStory from "../components/blog/LeadStory";
import StoryRow from "../components/blog/StoryRow";
import Message from "../components/ui/Message";
import { StoryListSkeleton } from "../components/ui/Skeleton";
import { BRAND } from "../config";
import { CATEGORIES } from "../lib/blog";
import { fetchBlogs, selectBlogs } from "../store/blogsSlice";

const useIsSlow = (isWaiting) => {
  const [isSlow, setIsSlow] = useState(false);
  useEffect(() => {
    if (!isWaiting) return setIsSlow(false);
    const timer = setTimeout(() => setIsSlow(true), 4000);
    return () => clearTimeout(timer);
  }, [isWaiting]);
  return isSlow;
};

const HomePage = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(selectBlogs);
  const [searchParams, setSearchParams] = useSearchParams();
  const topic = searchParams.get("topic") || "All";

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  const isLoading = !items.length && (status === "idle" || status === "loading");
  const isSlow = useIsSlow(isLoading);
  const visible = topic === "All" ? items : items.filter((blog) => blog.category === topic);
  const [lead, ...rest] = visible;

  const renderStories = () => {
    if (isLoading) {
      return (
        <>
          {isSlow && <p className="text-sm text-muted">Waking up the server. The first visit can take up to a minute.</p>}
          <StoryListSkeleton />
        </>
      );
    }
    if (status === "failed" && !items.length) {
      return (
        <Message
          title="The stories didn’t load"
          action={
            <button type="button" className="btn-primary" onClick={() => dispatch(fetchBlogs())}>
              Try again
            </button>
          }
        >
          {error}
        </Message>
      );
    }
    if (!lead) {
      return (
        <Message title="Nothing here yet" action={<Link to="/posts/new" className="btn-primary">Write the first one</Link>}>
          {topic === "All" ? "No one has published yet." : `No stories filed under ${topic} yet.`}
        </Message>
      );
    }
    return (
      <>
        <LeadStory blog={lead} />
        <div className="divide-y divide-line">
          {rest.map((blog) => (
            <StoryRow key={blog._id} blog={blog} />
          ))}
        </div>
      </>
    );
  };

  return (
    <div className="page pb-16">
      <section className="border-b border-ink py-10 sm:py-16">
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
          Writing worth <span className="box-decoration-clone bg-mark px-2">folding the corner</span> for.
        </h1>
        <p className="mt-4 max-w-xl font-serif text-lg text-muted">
          Notes, tutorials and opinions from people who build things. Read on {BRAND.name}, or add your own.
        </p>
      </section>

      <nav aria-label="Topics" className="flex gap-6 overflow-x-auto py-4">
        {["All", ...CATEGORIES].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={topic === name}
            onClick={() => setSearchParams(name === "All" ? {} : { topic: name })}
            className={`whitespace-nowrap text-sm font-medium ${topic === name ? "bg-ink px-2 text-paper" : "text-muted hover:text-ink"}`}
          >
            {name}
          </button>
        ))}
      </nav>

      {renderStories()}
    </div>
  );
};

export default HomePage;
