import { Note } from "../../DB/model/note.model.js";

export const createNote = async (data) => {
    return await Note.create(data);
};

export const getNotes = async () => {
    return await Note.find().populate("userId");
};