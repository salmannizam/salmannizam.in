import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IProjectScreenshot {
  url: string;
  alt: string;
  caption?: string;
}

export interface IProjectExtraLink {
  label: string;
  url: string;
}

export interface IProject extends Document {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  problemSolved: string;
  solution: string;
  roleAndContribution: string[];
  outcome: string;
  technologies: string[];
  category: string;
  coverImage: string;
  screenshots: IProjectScreenshot[];
  liveUrl: string;
  extraLinks: IProjectExtraLink[];
  githubUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  seoTitle: string;
  seoDescription: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    tagline: { type: String, default: "", trim: true },
    description: { type: String, required: true, trim: true },
    problemSolved: { type: String, default: "", trim: true },
    solution: { type: String, default: "", trim: true },
    roleAndContribution: { type: [String], default: [] },
    outcome: { type: String, default: "", trim: true },
    technologies: { type: [String], default: [] },
    category: { type: String, default: "Full-Stack Platform", trim: true, index: true },
    coverImage: { type: String, default: "" },
    screenshots: {
      type: [
        {
          url: { type: String, required: true },
          alt: { type: String, default: "" },
          caption: { type: String, default: "" },
        },
      ],
      default: [],
    },
    liveUrl: { type: String, default: "", trim: true },
    extraLinks: {
      type: [
        {
          label: { type: String, required: true },
          url: { type: String, required: true },
        },
      ],
      default: [],
    },
    githubUrl: { type: String, default: "", trim: true },
    featured: { type: Boolean, default: false, index: true },
    published: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0, index: true },
    seoTitle: { type: String, default: "", trim: true },
    seoDescription: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

export const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);
