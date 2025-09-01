import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    trim: true,
    required: function() {
      return this.provider === 'local'; // Name required only for local signup
    }
  },
  email: { 
    type: String, 
    unique: true, 
    required: true, 
    lowercase: true, 
    trim: true 
  },
  password: { 
    type: String, 
    required: function() {
      return this.provider === 'local'; // Password required only for local signup
    },
    minlength: 6, 
    select: false 
  },
  avatar: { type: String },
  provider: { 
    type: String, 
    enum: ['local', 'google'], 
    default: 'local' 
  },
  profileCompletion: {
    type: Number,
    default: 0
  },
  major: { type: String },
  year: { type: String },
  institution: { type: String }
}, { 
  timestamps: true 
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.models.User || mongoose.model('User', userSchema);