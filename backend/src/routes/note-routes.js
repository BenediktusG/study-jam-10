import express from "express";
import * as controller from "../controllers/note-controller.js";
import { verifyFirebaseToken } from "../middlewares/auth-middleware.js";

const router = express.Router();

// TODO: Gunakan Middleware Autentikasi

router.post("/", controller.create);
router.get("/", controller.list);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

export default router;
