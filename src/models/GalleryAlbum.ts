import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IGalleryAlbum extends Document {
  name: string;
  slug: string;
  description: string;
  order: number;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryAlbumSchema = new Schema<IGalleryAlbum>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    description: { type: String, default: "", trim: true },
    order: { type: Number, default: 0, index: true },
    published: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const GalleryAlbum: Model<IGalleryAlbum> =
  mongoose.models.GalleryAlbum ||
  mongoose.model<IGalleryAlbum>("GalleryAlbum", GalleryAlbumSchema);
