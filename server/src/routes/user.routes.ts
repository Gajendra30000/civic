import { Router } from "express";
import { registerUser, loginUser, logoutUser, getCurrentUser, updateProfile, toggleSaveIssue } from "../controllers/user.controller";
import { verifyJWT } from "../middleware/auth.middleware";

const router = Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(verifyJWT, logoutUser);

// secured routes
// secured routes
router.route("/current-user").get(verifyJWT, getCurrentUser);
router.route("/update-profile").patch(verifyJWT, updateProfile);
router.route("/save-issue/:issueId").post(verifyJWT, toggleSaveIssue);

// Superadmin routes
import { getAllUsers, banUser } from "../controllers/user.controller";
router.route("/admin/users").get(verifyJWT, getAllUsers);
router.route("/admin/ban/:userId").post(verifyJWT, banUser);

export default router;
