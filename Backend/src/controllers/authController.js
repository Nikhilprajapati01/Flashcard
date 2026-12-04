import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { isValidEmail, isValidPassword } from '../utils/validators.js';
import { logError } from '../utils/logger.js';

// 1. SIGNUP — Naya account banana
export async function signup(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ message: 'Naam chahiye' });
    if (!isValidEmail(email)) return res.status(400).json({ message: 'Sahi Email dalo' });
    if (!isValidPassword(password)) return res.status(400).json({ message: 'Password kam se kam 6 char ka hona chahiye' });

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(400).json({ message: 'Ye email pehle se hai' });

    // Password ko chhupana — asli password kabhi DB me nahi jayega
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name: name.trim(), email: email.toLowerCase(), password: hash });

    res.json({ token: generateToken(user._id), user: { id: user._id, name: user.name, email: user.email } });
  } catch (e) { logError('Signup fail', e); next(e); }
}

// 2. SIGNIN — Purana account kholna
export async function signin(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() });
    if (!user) return res.status(400).json({ message: 'User nahi mila' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Password galat hai' });

    res.json({ token: generateToken(user._id), user: { id: user._id, name: user.name, email: user.email } });
  } catch (e) { logError('Signin fail', e); next(e); }
}

// 3. FORGOT — Token banana (Demo me Token screen pe dikhayenge)
export async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() });
    if (!user) return res.status(400).json({ message: 'User nahi mila' });

    const token = crypto.randomBytes(3).toString('hex').toUpperCase(); // Jaise: A1B2C3
    user.resetPasswordToken = token;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 min
    await user.save();

    // Real app me ye Token Email pe jata hai, Demo me screen pe dikha denge
    res.json({ message: 'Reset Token ban gaya', resetToken: token });
  } catch (e) { logError('Forgot fail', e); next(e); }
}

// 4. RESET — Token + Naya Password se Password badalna
export async function resetPassword(req, res, next) {
  try {
    const { email, token, newPassword } = req.body;
    if (!isValidPassword(newPassword)) return res.status(400).json({ message: 'Naya Password kam se kam 6 char ka hona chahiye' });

    const user = await User.findOne({ email: email?.toLowerCase(), resetPasswordToken: token });
    if (!user) return res.status(400).json({ message: 'Token galat hai' });
    if (new Date() > user.resetPasswordExpires) return res.status(400).json({ message: 'Token khatam ho gaya, dobara Forgot dabao' });

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    res.json({ message: 'Password badal gaya, ab Sign In karo' });
  } catch (e) { logError('Reset fail', e); next(e); }
}