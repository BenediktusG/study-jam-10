import { db } from "../application/firestore.js";

const collection = db.collection("notes");

export async function createNote(uid, data) {
  const doc = await collection.add({
    uid,
    title: data.title,
    content: data.content,
    createdAt: new Date(),
  });
  return { id: doc.id };
}

export async function getNotes(uid) {
  const snapshot = await collection.where("uid", "==", uid).get();
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function updateNote(uid, noteId, data) {
  const ref = collection.doc(noteId);
  const doc = await ref.get();

  if (!doc.exists || doc.data().uid !== uid) {
    throw new Error("Forbidden");
  }

  await ref.update(data);
}

export async function deleteNote(uid, noteId) {
  const ref = collection.doc(noteId);
  const doc = await ref.get();

  if (!doc.exists || doc.data().uid !== uid) {
    throw new Error("Forbidden");
  }

  await ref.delete();
}
