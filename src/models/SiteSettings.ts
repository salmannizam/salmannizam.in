import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ISiteSettings extends Document {
  key: string;
  siteName: string;
  canonicalUrl: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  defaultOgImage: string;
  twitterHandle: string;
  googleSiteVerification: string;
  gaMeasurementId: string;
  robotsIndex: boolean;
  footerTagline: string;
  contactResponseTime: string;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    siteName: { type: String, default: "Salman Nizam" },
    canonicalUrl: { type: String, default: "https://salmannizam.in" },
    defaultSeoTitle: {
      type: String,
      default: "Salman Nizam — Co-Founder & Director at CoderLala Technologies | Full-Stack Developer & Software Architect",
    },
    defaultSeoDescription: {
      type: String,
      default:
        "Official website of Salman Nizam — Co-Founder & Director at CoderLala Technologies, Full-Stack Developer, Software Architect, and Cloud & DevOps Engineer based in Gurugram, India.",
    },
    defaultOgImage: { type: String, default: "/opengraph-image" },
    twitterHandle: { type: String, default: "" },
    googleSiteVerification: { type: String, default: "" },
    gaMeasurementId: { type: String, default: "" },
    robotsIndex: { type: Boolean, default: true },
    footerTagline: {
      type: String,
      default:
        "Building digital products, engineering scalable backend systems, and leading product technology from Gurugram, India.",
    },
    contactResponseTime: {
      type: String,
      default: "Usually responds within 24–48 business hours.",
    },
  },
  { timestamps: true }
);

export const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
