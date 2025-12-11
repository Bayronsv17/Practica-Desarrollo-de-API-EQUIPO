import * as User from "../models/user.model.js";

export const findAll = (req, res) => {
    const data = User.filterUser(req.query);
    console.log(`[UsersController] Fetching users with query:`, req.query);
    res.status(200).json(data);
};

export const findById = (req, res) => {
    const user = User.findById(req.params.id);
    return user
        ? res.status(200).json(user)
        : res.status(404).json({ message: "User not found" });
};

export const addUser = (req, res) => {
    const newUser = User.addUser(req.body);
    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            age: newUser.age,
            role: newUser.role,
            active: newUser.active,
            apiKey: newUser.apiKey,
        }
    });
};

export const updateUser = (req, res) => {
    const updatedUser = User.updateUser(req.params.id, req.body);

    return updatedUser
        ? res.status(200).json(updatedUser)
        : res.status(404).json({ message: "User not found" });
};
