import mongoose from "mongoose";

export const CATEGORIES = ["Tech", "Design", "AI", "Tutorials", "Lifestyle", "General"];

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [150, "Title must be 150 characters or fewer"],
    },
    subtitle: {
      type: String,
      default: "",
      trim: true,
      maxlength: [250, "Subtitle must be 250 characters or fewer"],
    },
    content: { type: String, required: [true, "Content is required"] },
    imageUrl: { type: String, default: "" },
    category: { type: String, default: "General" },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  },
  { timestamps: true },
);

export default mongoose.model("Post", postSchema);
