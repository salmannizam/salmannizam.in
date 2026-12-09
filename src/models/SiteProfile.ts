import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ISkillItem {
  name: string;
  category: string;
  summary?: string;
  order: number;
}

export interface IEducationItem {
  degree: string;
  field?: string;
  institution: string;
  location?: string;
  startYear?: string;
  endYear?: string;
  description?: string;
  order: number;
}

export interface ICertificationItem {
  title: string;
  issuer: string;
  year?: string;
  credentialUrl?: string;
  order: number;
}

export interface IMilestoneItem {
  year: string;
  title: string;
  description: string;
  order: number;
}

export interface ISiteProfile extends Document {
  key: string;
  fullName: string;
  professionalTitle: string;
  additionalExpertise: string;
  heroHeadline: string;
  heroSubheadline: string;
  shortBio: string;
  fullBio: string[];
  careerJourney: string;
  entrepreneurialJourney: string;
  engineeringPhilosophy: string;
  interests: string[];
  portraitUrl: string;
  portraitAlt: string;
  location: string;
  locationShort: string;
  availabilityStatus: string;
  isAvailable: boolean;
  email: string;
  phone: string;
  showPhonePublicly: boolean;
  socialLinks: {
    linkedin: string;
    github: string;
    medium: string;
    coderlala: string;
    coderlalaTeam: string;
    instagram: string;
    twitter: string;
  };
  showInstagramPublicly: boolean;
  showTwitterPublicly: boolean;
  skills: ISkillItem[];
  education: IEducationItem[];
  certifications: ICertificationItem[];
  milestones: IMilestoneItem[];
  updatedAt: Date;
}

const SkillSchema = new Schema<ISkillItem>(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    summary: { type: String, default: "", trim: true },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const EducationSchema = new Schema<IEducationItem>(
  {
    degree: { type: String, required: true, trim: true },
    field: { type: String, default: "", trim: true },
    institution: { type: String, required: true, trim: true },
    location: { type: String, default: "", trim: true },
    startYear: { type: String, default: "", trim: true },
    endYear: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const CertificationSchema = new Schema<ICertificationItem>(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    year: { type: String, default: "", trim: true },
    credentialUrl: { type: String, default: "", trim: true },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const MilestoneSchema = new Schema<IMilestoneItem>(
  {
    year: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const SiteProfileSchema = new Schema<ISiteProfile>(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    fullName: { type: String, required: true, trim: true },
    professionalTitle: { type: String, required: true, trim: true },
    additionalExpertise: { type: String, default: "Cloud & DevOps Engineering", trim: true },
    heroHeadline: { type: String, required: true, trim: true },
    heroSubheadline: { type: String, default: "", trim: true },
    shortBio: { type: String, required: true, trim: true },
    fullBio: { type: [String], default: [] },
    careerJourney: { type: String, default: "", trim: true },
    entrepreneurialJourney: { type: String, default: "", trim: true },
    engineeringPhilosophy: { type: String, default: "", trim: true },
    interests: { type: [String], default: [] },
    portraitUrl: { type: String, default: "/images/salman-nizam-portrait.webp" },
    portraitAlt: { type: String, default: "Salman Nizam portrait" },
    location: { type: String, default: "Gurugram, Haryana, India" },
    locationShort: { type: String, default: "Gurugram, India" },
    availabilityStatus: { type: String, default: "" },
    isAvailable: { type: Boolean, default: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, default: "", trim: true },
    showPhonePublicly: { type: Boolean, default: false },
    socialLinks: {
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      medium: { type: String, default: "" },
      coderlala: { type: String, default: "" },
      coderlalaTeam: { type: String, default: "" },
      instagram: { type: String, default: "" },
      twitter: { type: String, default: "" },
    },
    showInstagramPublicly: { type: Boolean, default: false },
    showTwitterPublicly: { type: Boolean, default: false },
    skills: { type: [SkillSchema], default: [] },
    education: { type: [EducationSchema], default: [] },
    certifications: { type: [CertificationSchema], default: [] },
    milestones: { type: [MilestoneSchema], default: [] },
  },
  { timestamps: true }
);

export const SiteProfile: Model<ISiteProfile> =
  mongoose.models.SiteProfile ||
  mongoose.model<ISiteProfile>("SiteProfile", SiteProfileSchema);
