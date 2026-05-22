// ─── Firestore Collection Hook ───
// Real-time listener for any Firestore collection, sorted by `order` field.
// Returns { data, loading }. Falls back to empty array while loading.

import { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";

export function useCollection(name, orderField = "order") {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let q;
    try {
      q = query(collection(db, name), orderBy(orderField, "asc"));
    } catch {
      setLoading(false);
      return;
    }

    const unsub = onSnapshot(
      q,
      (snap) => {
        const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setData(docs);
        setLoading(false);
      },
      (err) => {
        console.warn(`[useCollection] ${name}:`, err.message);
        setLoading(false);
      }
    );

    return unsub;
  }, [name, orderField]);

  return { data, loading };
}
