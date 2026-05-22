// ─── Auto-Seed Firestore ───
// Seeds Firestore collections from portfolio.js defaults if they are empty.
// Called once on app startup. Safe to call repeatedly — never overwrites existing data.

import { collection, getDocs, setDoc, doc, addDoc } from "firebase/firestore";
import { db } from "./firebase";
import { CONFIG, SKILLS, PROJECTS, CERTIFICATIONS, TIMELINE } from "../data/portfolio";

const DEFAULTS_SETTINGS = {
  name: CONFIG.name,
  identity: CONFIG.identity,
  email: CONFIG.email,
  github: CONFIG.github,
  linkedin: CONFIG.linkedin,
  resumeUrl: CONFIG.resumeUrl,
  availability: "Open to Internships",
  currentFocus: "AI + DATA + SOFTWARE",
  heroDescription:
    "I'm Tanish Diwakar, a 3rd-year student at SRM Institute of Science and Technology with a growing focus on Artificial Intelligence and Data Science. I enjoy learning through hands-on projects, hackathons, and software development while building toward a career in intelligent systems and data-driven technologies.",
  rotatingTexts: [
    "Learning AI & Data Science",
    "Building hands-on projects",
    "Exploring intelligent systems",
    "Practicing data-driven problem solving",
    "Growing through software development",
    "Working toward AI & Data Science",
  ],
  focusItems: [
    "Artificial Intelligence",
    "Data Science",
    "Software Development",
    "Hackathons & Rapid Builds",
    "Continuous Learning",
  ],
};

async function seedCollection(name, items) {
  const snap = await getDocs(collection(db, name));
  if (!snap.empty) return;

  for (let i = 0; i < items.length; i++) {
    await addDoc(collection(db, name), { ...items[i], order: i, visible: true });
  }
  console.log(`[seed] Seeded ${name}: ${items.length} docs`);
}

export async function seedIfEmpty() {
  try {
    // Settings — single doc
    const settingsSnap = await getDocs(collection(db, "settings"));
    if (settingsSnap.empty) {
      await setDoc(doc(db, "settings", "main"), DEFAULTS_SETTINGS);
      console.log("[seed] Seeded settings/main");
    }

    // Projects
    await seedCollection("projects", PROJECTS.map((p) => ({
      title: p.title,
      tagline: p.tagline,
      problem: p.problem || "",
      overview: p.overview || "",
      features: p.features || [],
      stack: p.stack || [],
      status: p.status || "",
      github: p.github || "",
      liveUrl: "",
      featured: p.featured || false,
      imageUrl: "",
    })));

    // Skills
    await seedCollection("skills", SKILLS.map((s) => ({
      category: s.category,
      icon: s.icon,
      items: s.items,
    })));

    // Certifications
    await seedCollection("certifications", CERTIFICATIONS.map((c) => ({
      name: c.name,
      issuer: c.issuer,
      issueDate: c.year || "",
      credentialId: "",
      credentialUrl: "",
      description: c.description || "",
      skills: [],
      imageUrl: "",
      featured: false,
    })));

    console.log("[seed] Auto-seed complete.");
  } catch (err) {
    // Silently fail — portfolio falls back to hardcoded defaults
    console.warn("[seed] Firestore unavailable, using defaults:", err.message);
  }
}
