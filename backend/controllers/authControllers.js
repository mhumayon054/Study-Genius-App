// backend/controllers/authControllers.js
import User from '../db/models/User.js';
import { OAuth2Client } from 'google-auth-library';
import { signTokens } from '../utils/auth.js';

// Optional: pass WEB client; leaving empty is also fine
const googleClient = new OAuth2Client(process.env.GOOGLE_WEB_CLIENT_ID);

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password required' });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(409).json({ success: false, message: 'Email already registered. Please login instead.' });
    }

    const user = await User.create({
      name,
      email,
      password,
      provider: 'local',
      profileCompletion: 25
    });

    const { accessToken, refreshToken } = signTokens(user);

    res.status(201).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        profileCompletion: user.profileCompletion
      },
      accessToken,
      refreshToken
    });
  } catch (e) {
    console.error('Registration error:', e);
    res.status(500).json({ success: false, message: 'Registration failed. Please try again.' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // password select karna zaroori hai
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const { accessToken, refreshToken } = signTokens(user);

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      accessToken,
      refreshToken,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


export const googleAuth = async (req, res) => {
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ success: false, message: 'Google token is required' });
    }

    // Build audience from BACKEND env (and accept EXPO_PUBLIC as fallback if present)
    const audiences = [
      process.env.GOOGLE_WEB_CLIENT_ID,           // web
      process.env.GOOGLE_OAUTH_CLIENT_ID,         // android
      process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,    // fallback if someone set these on server
      process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID
    ].filter(Boolean);

    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: audiences.length ? audiences : undefined
    });

    const payload = ticket.getPayload();
    if (!payload?.email) {
      return res.status(401).json({ success: false, message: 'Invalid Google token' });
    }

    const email = payload.email.toLowerCase();
    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        email,
        name: payload.name || email.split('@')[0],
        password: Math.random().toString(36).slice(2),
        avatar: payload.picture,
        provider: 'google',
        profileCompletion: 50
      });
    } else if (user.provider === 'local') {
      return res.status(409).json({
        success: false,
        message: 'This email is already registered with email/password. Please login with your password.'
      });
    }

    const { accessToken, refreshToken } = signTokens(user);

    res.json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        profileCompletion: user.profileCompletion
      },
      accessToken,
      refreshToken
    });
  } catch (e) {
    console.error('Google auth error:', e);
    res.status(401).json({ success: false, message: 'Google authentication failed' });
  }
};

export const logout = async (_req, res) => {
  try {
    res.json({ success: true, message: 'Logged out successfully' });
  } catch (e) {
    console.error('Logout error:', e);
    res.status(500).json({ success: false, message: 'Logout failed' });
  }
};


export const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body || {};
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: 'Refresh token is required' });
    }
    const jwt = await import('jsonwebtoken');
    let payload;
    try {
      payload = jwt.default.verify(refreshToken, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET);
    } catch {
      return res.status(401).json({ success: false, message: 'Invalid refresh token' });
    }
    const user = await User.findById(payload.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const { accessToken: newAccessToken, refreshToken: newRefreshToken } = signTokens(user);
    res.json({ success: true, accessToken: newAccessToken, refreshToken: newRefreshToken });
  } catch (e) {
    console.error('Refresh token error:', e);
    res.status(500).json({ success: false, message: 'Failed to refresh token' });
  }
};

