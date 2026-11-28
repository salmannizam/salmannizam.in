import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IContactMessage extends Document {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "archived";
  ipHash: string;
  userAgent: string;
  notifiedByEmail: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ContactMessageSchema = new Schema<IContactMessage>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    company: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["unread", "read", "archived"],
      default: "unread",
      index: true,
    },
    ipHash: { type: String, default: "" },
    userAgent: { type: String, default: "" },
    notifiedByEmail: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ContactMessageSchema.index({ createdAt: -1 });

export const ContactMessage: Model<IContactMessage> =
  mongoose.models.ContactMessage ||
  mongoose.model<IContactMessage>("ContactMessage", ContactMessageSchema);
