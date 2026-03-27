import {Router} from "express";

const router = Router();

router.post("/register", (req, res) => {
    console.log("register form");
    res.send("backend received register");
});

router.post("/login", (req, res) => {
    console.log("login form");
    res.send("backend received login");
})

export default router;