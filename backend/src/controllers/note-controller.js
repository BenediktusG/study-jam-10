import * as service from "../services/note-service.js";

export async function create(req, res) {
  const result = await service.createNote(req.user.uid, req.body);
  res.status(201).json(result);
}

export async function list(req, res) {
  const notes = await service.getNotes(req.user.uid);
  res.json(notes);
}

export async function update(req, res) {
  try {
    await service.updateNote(req.user.uid, req.params.id, req.body);
    res.json({ message: "Updated" });
  } catch {
    res.status(403).json({ message: "Forbidden" });
  }
}

export async function remove(req, res) {
  try {
    await service.deleteNote(req.user.uid, req.params.id);
    res.json({ message: "Deleted" });
  } catch {
    res.status(403).json({ message: "Forbidden" });
  }
}
