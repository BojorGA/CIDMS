const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    console.log('🔐 Auth token:', token ? 'Present' : 'Missing');
    
    if (!token) {
      console.log('❌ No token provided');
      return res.status(401).json({ 
        success: false,
        message: 'No token provided' 
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('🔓 Decoded token:', decoded);
    
    const user = await User.findById(decoded.userId || decoded.id).select('-password');
    
    if (!user) {
      console.log('❌ User not found for ID:', decoded.userId || decoded.id);
      return res.status(401).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    console.log('✅ User authenticated:', user._id, user.fullName);
    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    console.error('❌ Auth error:', error.message);
    res.status(401).json({ 
      success: false,
      message: 'Invalid or expired token' 
    });
  }
};

const checkRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        success: false,
        message: 'Please authenticate first' 
      });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false,
        message: `Access denied. Required roles: ${roles.join(', ')}` 
      });
    }
    
    next();
  };
};

module.exports = { auth, checkRole };