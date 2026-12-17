import Blog from "./blog.schema.js";

const AUTHOR_FIELDS = "username profileImage";

export const getAllBlogs = () =>
  Blog.find().populate("user", AUTHOR_FIELDS).sort({ createdAt: -1 }).lean();

export const getBlogById = (id) => Blog.findById(id).populate("user", AUTHOR_FIELDS);

export const createBlog = async (data) => {
  const blog = await Blog.create(data);
  return blog.populate("user", AUTHOR_FIELDS);
};
