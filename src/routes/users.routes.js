import { Router } from "express";

import {
  getUsers,
  save,
  update,
  deletes,
  authUser,
} from "../controllers/users.controller.js";

import { verificationAccess } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/auth", authUser);
router.get("/", verificationAccess, getUsers);
router.post("/", verificationAccess, save);
router.put("/:id", verificationAccess, update);
router.delete("/:id", verificationAccess, deletes);



export default router;