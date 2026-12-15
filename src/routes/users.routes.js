import { Router } from "express";

import { getUsers,save,update,deletes } from "../controllers/users.controller.js";

const router = Router();

router.get("/",getUsers);
router.post("/", save);
router.put("/:id", update);
router.delete("/:id", deletes);


export default router;