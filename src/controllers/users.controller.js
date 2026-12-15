import {
    allUsers,
    saveUser,
    updateUser,
    deleteUser,
    usersDB,
} from "../models/users.model.js";

export const getUsers = async (req, res) => {
    const users = await allUsers();
    res.json(users);
};

export const save = async (req, res) => {
    const newUser = req.body;
    if (!newUser || !newUser.name || !newUser.email || !newUser.role) {
        res.status(400).json({ error: "Los campos son obligatorios" });
        return;
    }
    const users = await saveUser(newUser);
    res.status(200).json(users);
};

export const update = async (req, res) => {
    const id = parseInt(req.params.id);

     if (!id) {
       return res.status(404).json({ error: "El id debe ser un numero" });
     }

    const userData = {
        name: req.body?.name,
        email: req.body?.email,
        role: req.body?.role,
    };

    if (!userData.name || !userData.email || !userData.role) {
        return res.status(400).json({ error: "Los campos son obligatorios" });
    }

    const update = await updateUser(id, userData);

    if (!update) {
        return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.status(200).json(update);
};

export const deletes = (req, res) => {
    const id = parseInt(req.params.id);

    if (!id) {
      return res.status(404).json({ error: "El id debe ser un numero" });
    }

    if (isNaN(id) || id < 0 || id >= usersDB.length) {
        return res.status(404).json({ error: "Usuario no encontrado" });
    }

    usersDB.splice(id, 1);

    res.status(200).json(usersDB);
};
