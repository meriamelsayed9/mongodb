import { Router } from "express";

import {
    createNoteController,
    getNotesController
} from "./note.controller.js";

const router = Router();

router.post("/", createNoteController);

router.get("/", getNotesController);

export default router;