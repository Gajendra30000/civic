import { Router } from "express";
import {
    createIssue,
    getAllIssues,
    toggleUpvote,
    updateIssueStatus,
    getIssueById,

    getMyIssues,
    verifyIssue,
    deleteIssue
} from "../controllers/issue.controller";
import { verifyJWT } from "../middleware/auth.middleware";
import { upload } from "../middleware/multer.middleware";

const router = Router();

router.route("/my-issues").get(verifyJWT, getMyIssues);

router.route("/")
    .get(getAllIssues)
    .post(verifyJWT, upload.array("files", 5), createIssue);

router.route("/:issueId")
    .get(getIssueById)
    .delete(verifyJWT, deleteIssue);

// Status and Verification
router.route("/:issueId/upvote").post(verifyJWT, toggleUpvote);
router.route("/:issueId/status").patch(verifyJWT, updateIssueStatus);
router.route("/:issueId/verify").post(verifyJWT, verifyIssue);

export default router;
