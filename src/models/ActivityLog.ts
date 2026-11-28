import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IActivityLog extends Document {
  action: string;
  entityType: string;
  entityTitle: string;
  actorEmail: string;
  createdAt: Date;
}

const ActivityLogSchema = new Schema<IActivityLog>(
  {
    action: { type: String, required: true, trim: true },
    entityType: { type: String, required: true, trim: true },
    entityTitle: { type: String, default: "", trim: true },
    actorEmail: { type: String, default: "", trim: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

ActivityLogSchema.index({ createdAt: -1 });

export const ActivityLog: Model<IActivityLog> =
  mongoose.models.ActivityLog ||
  mongoose.model<IActivityLog>("ActivityLog", ActivityLogSchema);
