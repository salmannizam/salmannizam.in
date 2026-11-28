import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IBlogPost extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string;
  category: string;
  tags: string[];
  authorName: string;
  readingTimeMinutes: number;
  status: "draft" | "published";
  featured: boolean;
  publishedAt?: Date | null;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    excerpt: { type: String, default: "", trim: true },
    content: { type: String, default: "" },
    coverImage: { type: String, default: "" },
    coverAlt: { type: String, default: "", trim: true },
    category: { type: String, default: "Engineering", trim: true, index: true },
    tags: { type: [String], default: [], index: true },
    authorName: { type: String, default: "Salman Nizam", trim: true },
    readingTimeMinutes: { type: Number, default: 1 },
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    featured: { type: Boolean, default: false, index: true },
    publishedAt: { type: Date, default: null },
    seoTitle: { type: String, default: "", trim: true },
    seoDescription: { type: String, default: "", trim: true },
    ogImage: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

BlogPostSchema.index({ status: 1, publishedAt: -1 });

export const BlogPost: Model<IBlogPost> =
  mongoose.models.BlogPost || mongoose.model<IBlogPost>("BlogPost", BlogPostSchema);
