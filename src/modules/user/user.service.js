import bcrypt from "bcryptjs";
import { User } from "../../DB/model/user.model.js";

export const signup = async (data) => {
    const { name, email, password, phone, age } = data;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        phone,
        age
    });

    return user;
};


export const login = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }

    return user;
};


export const updateUser = async (id, data) => {
    const user = await User.findById(id);

    if (!user) {
        throw new Error("User not found");
    }

    const { name, email, phone, age } = data;

    if (email && email !== user.email) {
        const existingEmail = await User.findOne({ email });

        if (existingEmail) {
            throw new Error("Email already exists");
        }
    }

    const updatedUser = await User.findByIdAndUpdate(
        id,
        {
            name,
            email,
            phone,
            age
        },
        {
            new: true,
            runValidators: true
        }
    );

    return updatedUser;
};


export const deleteUser = async (id) => {
    const user = await User.findById(id);

    if (!user) {
        throw new Error("User not found");
    }

    await User.findByIdAndDelete(id);
};


export const getUserById = async (id) => {
    const user = await User.findById(id);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
};