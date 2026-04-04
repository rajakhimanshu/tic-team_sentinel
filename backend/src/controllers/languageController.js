/**
 * Language Management Controller
 */
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

export const getLanguages = asyncHandler(async (req, res) => {
  const languages = [
    { id: 'en', name: 'English', native: 'English', flag: '🇬🇧' },
    { id: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
    { id: 'mr', name: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
    { id: 'te', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
  ];

  return res.status(200).json(
    new ApiResponse(200, languages, "Languages fetched successfully")
  );
});

export const setUserLanguage = asyncHandler(async (req, res) => {
  const { language } = req.body;

  const validLanguages = ['en', 'hi', 'mr', 'te'];
  if (!validLanguages.includes(language)) {
    throw new ApiError(400, "Invalid language selected");
  }

  // Store in session/localStorage handled on frontend
  return res.status(200).json(
    new ApiResponse(200, { language }, "Language preference saved")
  );
});
