//src/controllers/profile.controller.ts
import type { Request, Response } from "express";
import * as profileService from "../services/profile.service";

export const store = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const profile = await profileService.createProfile(userId, req.body);
    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: "Failed create profile" });
  }
};

export const show = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const profile = await profileService.getProfileByUserId(userId!);
    res.json(profile);
  } catch {
    res.status(404).json({ message: "Profile not found" });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const profile = await profileService.updateProfile(userId!, req.body);
    res.json(profile);
  } catch {
    res.status(400).json({ message: "Update failed" });
  }
};

export const destroy = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    await profileService.deleteProfile(userId!);
    res.status(204).send();
  } catch {
    res.status(400).json({ message: "Delete failed" });
  }
};
