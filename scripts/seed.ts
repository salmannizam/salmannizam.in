import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();
import mongoose from "mongoose";
import { hashPassword } from "../src/lib/auth";
import {
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SETTINGS,
} from "../src/lib/defaults";
import { AdminUser } from "../src/models/AdminUser";
import { SiteProfile } from "../src/models/SiteProfile";
import { Experience } from "../src/models/Experience";
import { Project } from "../src/models/Project";
import { SiteSettings } from "../src/models/SiteSettings";
import { GalleryAlbum } from "../src/models/GalleryAlbum";

async function runSeed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("ERROR: MONGODB_URI is not set. Configure it in .env.local or your environment.");
    process.exit(1);
  }

  const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  const adminName = (process.env.ADMIN_NAME || "Salman Nizam").trim();

  if (!adminEmail || !adminPassword || adminPassword.length < 12) {
    console.error(
      "ERROR: ADMIN_EMAIL and ADMIN_PASSWORD (minimum 12 characters) must be set in environment variables to initialize the administrator account."
    );
    process.exit(1);
  }

  console.log("Connecting to MongoDB...");
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  console.log("Connected.");

  // 1. Initialize or update Admin User (idempotent, no hardcoded credentials)
  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await AdminUser.create({
      email: adminEmail,
      name: adminName,
      passwordHash: hashPassword(adminPassword),
      role: "admin",
    });
    console.log(`Created administrator account: ${adminEmail}`);
  } else {
    console.log(`Administrator account already exists: ${adminEmail} (unchanged)`);
  }

  // 2. Seed SiteProfile if missing
  const existingProfile = await SiteProfile.findOne({ key: "primary" });
  if (!existingProfile) {
    await SiteProfile.create({ key: "primary", ...DEFAULT_PROFILE });
    console.log("Seeded verified SiteProfile for Salman Nizam.");
  } else {
    console.log("SiteProfile already exists (unchanged).");
  }

  // 3. Seed SiteSettings if missing
  const existingSettings = await SiteSettings.findOne({ key: "primary" });
  if (!existingSettings) {
    await SiteSettings.create({ key: "primary", ...DEFAULT_SETTINGS });
    console.log("Seeded SiteSettings (canonical: https://salmannizam.in).");
  } else {
    console.log("SiteSettings already exists (unchanged).");
  }

  // 4. Seed Experiences if collection is empty
  const expCount = await Experience.countDocuments();
  if (expCount === 0) {
    await Experience.insertMany(
      DEFAULT_EXPERIENCES.map(({ id: _ignored, ...rest }) => rest)
    );
    console.log(`Seeded ${DEFAULT_EXPERIENCES.length} verified career roles.`);
  } else {
    console.log(`Experience collection already has ${expCount} entries (unchanged).`);
  }

  // 5. Seed Projects if collection is empty
  const projCount = await Project.countDocuments();
  if (projCount === 0) {
    await Project.insertMany(
      DEFAULT_PROJECTS.map(({ id: _ignored, ...rest }) => rest)
    );
    console.log(`Seeded ${DEFAULT_PROJECTS.length} verified projects.`);
  } else {
    console.log(`Project collection already has ${projCount} entries (unchanged).`);
  }

  // 6. Seed Default Gallery Albums (empty of fabricated photos; ready for real uploads)
  const albumCount = await GalleryAlbum.countDocuments();
  if (albumCount === 0) {
    await GalleryAlbum.insertMany([
      {
        name: "Work & Leadership",
        slug: "work-and-leadership",
        description: "Engineering sessions, office milestones, and building CoderLala Technologies.",
        order: 1,
        published: true,
      },
      {
        name: "Events & Speaking",
        slug: "events-and-speaking",
        description: "Tech conferences, meetups, workshops, and community sessions.",
        order: 2,
        published: true,
      },
      {
        name: "Personal & Travel",
        slug: "personal-and-travel",
        description: "Moments beyond the terminal.",
        order: 3,
        published: true,
      },
    ]);
    console.log("Seeded starter gallery albums (no fabricated photos added).");
  }

  await mongoose.disconnect();
  console.log("Seed complete.");
}

runSeed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
