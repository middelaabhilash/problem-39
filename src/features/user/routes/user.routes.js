import express from "express";
import jwtAuth from "../../../middlewares/jwtAuth.js";
import { getAllProducts } from "../../product/controller/product.controller.js";
import { loginUser, registerUser } from "../controller/user.controller.js";

const router = express.Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);


export default router;
