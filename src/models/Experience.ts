import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IExperience extends Document {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  dateLabel: string;
  location: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  companyWebsite: string;
  companyLogo: string;
  order: number;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    company: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    startDate: { type: String, default: "", trim: true },
    endDate: { type: String, default: "", trim: true },
    isCurrent: { type: Boolean, default: false },
    dateLabel: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
    responsibilities: { type: [String], default: [] },
    achievements: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    companyWebsite: { type: String, default: "", trim: true },
    companyLogo: { type: String, default: "", trim: true },
    order: { type: Number, default: 0, index: true },
    published: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Experience: Model<IExperience> =
  mongoose.models.Experience ||
  mongoose.model<IExperience>("Experience", ExperienceSchema);
