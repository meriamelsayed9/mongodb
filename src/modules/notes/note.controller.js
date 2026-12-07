import {
    createNote,
    getNotes
} from "./note.service.js";


export const createNoteController = async (req, res, next) => {
    try {
        const note = await createNote(req.body);

        return res.status(201).json(note);
    } catch (error) {
        next(error);
    }
};


export const getNotesController = async (req, res, next) => {
    try {
        const notes = await getNotes();

        return res.status(200).json(notes);
    } catch (error) {
        next(error);
    }
};