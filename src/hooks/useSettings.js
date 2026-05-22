// ─── Settings Document Hook ───
// Real-time listener for the settings/main Firestore document.
// Merges with hardcoded defaults so nothing is ever null.

import { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";
import { CONFIG } from "../data/portfolio";

const DEFAULTS = {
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

export function useSettings() {
  const [settings, setSettings] = useState(DEFAULTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsub;
    try {
      unsub = onSnapshot(
        doc(db, "settings", "main"),
        (snap) => {
          if (snap.exists()) {
            setSettings({ ...DEFAULTS, ...snap.data() });
          }
          setLoading(false);
        },
        (err) => {
          console.warn("[useSettings]", err.message);
          setLoading(false);
        }
      );
    } catch {
      setLoading(false);
    }

    return () => unsub?.();
  }, []);

  return { settings, loading };
}
