import {
    signup,
    login,
    updateUser,
    deleteUser,
    getUserById
} from "./user.service.js";


export const signupController = async (req, res, next) => {
    try {
        const user = await signup(req.body);

        return res.status(201).json({
            message: "User added successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};


export const loginController = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await login(email, password);

        return res.status(200).json({
            message: "Login successful",
            user
        });
    } catch (error) {
        next(error);
    }
};


export const updateUserController = async (req, res, next) => {
    try {
        const id = req.params.id || req.query.id;

        const user = await updateUser(id, req.body);

        return res.status(200).json({
            message: "User updated successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};


export const deleteUserController = async (req, res, next) => {
    try {
        const id = req.query.id;

        await deleteUser(id);

        return res.status(200).json({
            message: "User deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};


export const getUserController = async (req, res, next) => {
    try {
        const id = req.query.id;

        const user = await getUserById(id);

        return res.status(200).json(user);
    } catch (error) {
        next(error);
    }
};