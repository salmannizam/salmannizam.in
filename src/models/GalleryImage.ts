import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";

export interface IGalleryImage extends Document {
  title: string;
  caption: string;
  altText: string;
  imageUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  albumId?: Types.ObjectId | null;
  albumName: string;
  albumSlug: string;
  takenDate: string;
  location: string;
  order: number;
  published: boolean;
  featured: boolean;
  storageKey: string;
  thumbStorageKey: string;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryImageSchema = new Schema<IGalleryImage>(
  {
    title: { type: String, required: true, trim: true },
    caption: { type: String, default: "", trim: true },
    altText: { type: String, default: "", trim: true },
    imageUrl: { type: String, required: true },
    thumbnailUrl: { type: String, required: true },
    width: { type: Number, default: 1200 },
    height: { type: Number, default: 900 },
    albumId: { type: Schema.Types.ObjectId, ref: "GalleryAlbum", default: null, index: true },
    albumName: { type: String, default: "General", trim: true },
    albumSlug: { type: String, default: "general", lowercase: true, trim: true, index: true },
    takenDate: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    order: { type: Number, default: 0, index: true },
    published: { type: Boolean, default: true, index: true },
    featured: { type: Boolean, default: false, index: true },
    storageKey: { type: String, default: "" },
    thumbStorageKey: { type: String, default: "" },
  },
  { timestamps: true }
);

GalleryImageSchema.index({ published: 1, order: 1, createdAt: -1 });

export const GalleryImage: Model<IGalleryImage> =
  mongoose.models.GalleryImage ||
  mongoose.model<IGalleryImage>("GalleryImage", GalleryImageSchema);
