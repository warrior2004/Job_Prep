const express = require("express");
const authController = require("../controllers/auth.controller")


const authRouter = express.Router()

/**
 * @route POST /api/auth/register
 * @description Register new user
 * @access Public
 */

authRouter.post("/register", authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description Login user
 * @access Public
 */

authRouter.post("/login", authController.loginUserController)

/**
 * @route GET /api/auth/login
 * @description clear token from user cookie and add token in blacklist
 * @access Public
 */

authRouter.get("/logout", authController.logoutUserController)

module.exports = authRouter