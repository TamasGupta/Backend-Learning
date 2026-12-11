import { Router } from "express";
import {
  changeCurrentPassword,
  getCurrentUser,
  getUserChhanelProfile,
  getWatchHistory,
  loginUser,
  logoutUser,
  refreshAccessToken,
  registerUser,
  updateAccountDetails,
  updateUserAvatar,
  updateUserCoverImage,
} from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJwt } from "../middlewares/auth.middelware.js";
const router = Router();

router.route("/register").post(
  upload.fields([
    {
      name: "avatar",
      maxCount: 1,
    },
    {
      name: "coverImage",
      maxCount: 1,
    },
  ]),
  registerUser,
);

router.route("/login").post(loginUser);

//secured Routes

router.route("/logout").post(verifyJwt, logoutUser);
router.route("/refreshToken").post(refreshAccessToken);
router.route("/changePassword").post(verifyJwt, changeCurrentPassword);
router.route("/updateUser").patch(verifyJwt, updateAccountDetails);
router
  .route("/updateAvatar")
  .post(verifyJwt, upload.single("avatar"), updateUserAvatar);
router
  .route("/updateCoverImage")
  .post(verifyJwt, upload.single("coverImage"), updateUserCoverImage);
router.route("/channel/:username").get(verifyJwt, getUserChhanelProfile);
router.route("/watchHistory").get(verifyJwt, getWatchHistory);
router.route("/userDetails").get(verifyJwt, getCurrentUser);

export default router;
