import AppError from "../../../utils/AppError.js";
import { sanitizeRichText, stripHtml, toPlainText } from "../../../utils/sanitize.util.js";
import { createBlog, getAllBlogs, getBlogById } from "../model/blog.repository.js";
import { CATEGORIES } from "../model/blog.schema.js";

const EXCERPT_LENGTH = 180;
const WORDS_PER_MINUTE = 200;

const toSummary = ({ _id, title, subtitle, content, imageUrl, category, user, createdAt }) => {
  const text = toPlainText(content);
  const words = text ? text.split(" ").length : 0;

  return {
    _id,
    title,
    subtitle,
    imageUrl,
    category,
    user,
    createdAt,
    excerpt: text.length > EXCERPT_LENGTH ? `${text.slice(0, EXCERPT_LENGTH).trimEnd()}…` : text,
    readTime: `${Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))} min read`,
  };
};

const toDetail = (blog) => ({ ...toSummary(blog), content: blog.content });

const isSafeImageUrl = (url) => /^(https?:\/\/|data:image\/svg\+xml[;,])/i.test(url);

const parseBlogInput = ({ title, subtitle, content, imageUrl, category }) => {
  if (typeof title !== "string" || typeof content !== "string") {
    throw new AppError(400, "Title and content are required");
  }

  const data = {
    title: stripHtml(title),
    subtitle: typeof subtitle === "string" ? stripHtml(subtitle) : "",
    content: sanitizeRichText(content),
    imageUrl: typeof imageUrl === "string" && isSafeImageUrl(imageUrl.trim()) ? imageUrl.trim() : "",
    category: CATEGORIES.includes(category) ? category : "General",
  };

  if (!data.title || !(toPlainText(data.content) || /<(img|hr)\b/.test(data.content))) {
    throw new AppError(400, "Title and content are required");
  }
  return data;
};

const findOwnedBlog = async (blogId, userId) => {
  const blog = await getBlogById(blogId);
  if (!blog) throw new AppError(404, "Article not found");
  if (!blog.user?._id.equals(userId)) {
    throw new AppError(403, "You can only change your own articles");
  }
  return blog;
};

export const listBlogs = async (req, res) => {
  const blogs = await getAllBlogs();
  res.json(blogs.map(toSummary));
};

export const showBlog = async (req, res) => {
  const blog = await getBlogById(req.params.id);
  if (!blog) throw new AppError(404, "Article not found");
  res.json(toDetail(blog));
};

export const addBlog = async (req, res) => {
  const blog = await createBlog({ ...parseBlogInput(req.body), user: req.user._id });
  res.status(201).json({ message: "Article published", blog: toDetail(blog) });
};

export const editBlog = async (req, res) => {
  const blog = await findOwnedBlog(req.params.id, req.user._id);
  blog.set(parseBlogInput(req.body));
  await blog.save();
  res.json({ message: "Changes saved", blog: toDetail(blog) });
};

export const removeBlog = async (req, res) => {
  const blog = await findOwnedBlog(req.params.id, req.user._id);
  await blog.deleteOne();
  res.json({ message: "Article deleted" });
};
