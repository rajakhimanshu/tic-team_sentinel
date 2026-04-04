import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import User from "../models/userModel.js";
import otpGenerator from "otp-generator";

// Helper to generate and set OTP
const generateAndSetOtp = async (user) => {
  const otp = otpGenerator.generate(4, {
    upperCaseAlphabets: false,
    specialChars: false,
    lowerCaseAlphabets: false,
  });
  user.otp = otp;
  user.otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes expiry
  await user.save({ validateBeforeSave: false });
  console.log(`[OTP DEBUG] OTP for ${user.mobile}: ${otp}`); // In production, send via SMS
  return otp;
};

const signup = asyncHandler(async (req, res) => {
  const {
    username,
    mobile,
    aadhar,
    gender,
    role,
    password,
    name,
    address,
    pincode,
  } = req.body;

  // Validation
  if ([mobile, aadhar, gender].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "Mobile, Aadhar, and Gender are required");
  }

  // Check if user already exists
  const existedUser = await User.findOne({
    $or: [{ mobile }, { aadhar }],
  });

  if (existedUser) {
    throw new ApiError(409, "User with mobile or Aadhar already exists");
  }

  // Create user (password hashing handled by model pre-save)
  const user = await User.create({
    username: username || `user_${mobile.slice(-4)}`,
    mobile,
    aadhar,
    gender,
    role: role || "user",
    password,
    name,
    address,
    pincode,
  });

  // Generate OTP
  await generateAndSetOtp(user);

  return res
    .status(201)
    .json(new ApiResponse(201, { userId: user._id }, "Registration successful. Please verify OTP."));
});

const verifyOtp = asyncHandler(async (req, res) => {
  const { mobile, otp } = req.body;

  if (!mobile || !otp) {
    throw new ApiError(400, "Mobile and OTP are required");
  }

  const user = await User.findOne({ mobile });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (user.otp !== otp || user.otpExpires < Date.now()) {
    throw new ApiError(400, "Invalid or expired OTP");
  }

  // Clear OTP and mark verified
  user.otp = undefined;
  user.otpExpires = undefined;
  user.isVerified = true;
  await user.save({ validateBeforeSave: false });

  // Generate token
  const accessToken = user.generateAccessToken();

  return res
    .status(200)
    .json(new ApiResponse(200, { user, accessToken }, "OTP verified successfully."));
});

const login = asyncHandler(async (req, res) => {
  const { username, mobile, password } = req.body;

  if (!(username || mobile) || !password) {
    throw new ApiError(400, "Username/Mobile and Password are required");
  }

  const user = await User.findOne({
    $or: [{ username }, { mobile }],
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isPasswordCorrect = await user.isPasswordCorrect(password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid user credentials");
  }

  const accessToken = user.generateAccessToken();

  return res
    .status(200)
    .json(new ApiResponse(200, { user, accessToken }, "Login successful."));
});

const resendOtp = asyncHandler(async (req, res) => {
  const { mobile } = req.body;

  if (!mobile) {
    throw new ApiError(400, "Mobile number is required");
  }

  const user = await User.findOne({ mobile });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  await generateAndSetOtp(user);

  return res.status(200).json(new ApiResponse(200, {}, "OTP resent successfully."));
});

export { signup, verifyOtp, login, resendOtp };
