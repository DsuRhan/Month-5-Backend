import type { Request, Response } from "express";
import * as profileService from "../services/profile.service";

/* =========================
   CREATE PROFILE
========================= */
export const store = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const profile = await profileService.createProfile({
      userId,
      name: req.body.name,
      gender: req.body.gender,
      address: req.body.address,
      image: req.body.image
    });

    res.status(201).json(profile);
  } catch (error: any) {
    res.status(400).json({
      message: error.message ?? "Failed create profile"
    });
  }
};

/* =========================
   GET PROFILE (BY USER)
========================= */
export const show = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const profile = await profileService.getProfileByUserId(userId);
    res.json(profile);
  } catch (error: any) {
    res.status(404).json({
      message: error.message ?? "Profile not found"
    });
  }
};

/* =========================
   UPDATE PROFILE
========================= */
export const update = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const profile = await profileService.updateProfile(userId, req.body);
    res.json(profile);
  } catch (error: any) {
    res.status(400).json({
      message: error.message ?? "Update failed"
    });
  }
};

/* =========================
   DELETE PROFILE
========================= */
export const destroy = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await profileService.deleteProfile(userId);
    res.status(204).send();
  } catch (error: any) {
    res.status(400).json({
      message: error.message ?? "Delete failed"
    });
  }
};
