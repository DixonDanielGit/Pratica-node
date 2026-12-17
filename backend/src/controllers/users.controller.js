import jwt from "jsonwebtoken";

import {
  allUsers,
  saveUser,
  updateUser,
  deleteUser,
  startSession,
} from "../models/users.model.js";

export const getUsers = async (req, res,next) => {
  try {
    const users = await allUsers();
    res.json(users);
  } catch (error) {
    next(error)
  }
};

export const authUser = async (req, res,error) => {
  try {
    const secretKey = process.env.JWT_SECRET;
    const dataUser = {
      name: req.body.name,
      email: req.body.email,
    };

    if (!dataUser.name || !dataUser.email) {
      res.status(400).json({ error: "Los campos son obligatorios" });
      return;
    }

    const session = await startSession(dataUser);

    if (!session) {
      res
        .status(400)
        .json({ error: "Error el usuario o correo no concuerdan." });
      return;
    }

    // Create a JWT token with user data.
    const token = jwt.sign(
      { id: session.id, name: session.name, role: session.role },
      secretKey,
      { expiresIn: "1h" },
    );
    res.status(200).json({ token });
  } catch (error) {
    next(error)
  }
};

export const save = async (req, res,next) => {
    try {
          const newUser = req.body;
          if (!newUser || !newUser.name || !newUser.email || !newUser.role) {
            res.status(400).json({ error: "Los campos son obligatorios" });
            return;
          }
          const users = await saveUser(newUser);
          res.status(200).json(users);
    } catch (error) {
        next(error)
    }
};

export const update = async (req, res,next) => {
  try {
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
  } catch (error) {
    next(error)
  }
};

export const deletes = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const state = req.params.state;

    if (!id) {
      return res.status(404).json({ error: "El id debe ser un numero" });
    }

    if (isNaN(id) || id < 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const user = await deleteUser(id,state);

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};
