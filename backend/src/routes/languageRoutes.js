import express from "express";
import { getLanguages, setUserLanguage } from "../controllers/languageController.js";

const router = express.Router();

router.get("/", getLanguages);
router.post("/set", setUserLanguage);

export default router;
