import {Router} from "express";
import { load_landing_page, load_login_page } from "../controllers/page_controller.mjs";

const router = Router();

router.get("/", load_landing_page);
router.get("/login", load_login_page)

export default router;