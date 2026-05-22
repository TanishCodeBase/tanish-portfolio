// ─── Auto-Seed Firestore ───
// Seeds Firestore collections from portfolio.js defaults if they are empty.
// Called once on app startup. Safe to call repeatedly — never overwrites existing data.

import { collection, getDocs, setDoc, doc, addDoc } from "firebase/firestore";
import { db } from "./firebase";
import { CONFIG, SKILLS, PROJECTS, CERTIFICATIONS, TIMELINE, EDUCATION } from "../data/portfolio";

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
    "3rd-year ECE student at SRM Institute of Science and Technology, exploring Artificial Intelligence, Data Science, and software development through hands-on projects, certifications, and continuous learning.",
  portraitUrl: "",
  rotatingTexts: [
    "Learning AI & data-driven systems",
    "Building hands-on technical projects",
    "Exploring software & intelligent systems",
    "Practicing problem-solving through development",
    "Continuously learning AI & Data Science",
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

    // Education
    await seedCollection("education", EDUCATION.map((e) => ({
      year: e.year,
      institution: e.institution,
      degree: e.degree || "",
      current: e.current || false,
      statusTag: e.statusTag || "",
      cgpa: e.cgpa || "",
      focusTags: e.focusTags || [],
      description: e.description || "",
    })));

    console.log("[seed] Auto-seed complete.");
  } catch (err) {
    // Silently fail — portfolio falls back to hardcoded defaults
    console.warn("[seed] Firestore unavailable, using defaults:", err.message);
  }
}
