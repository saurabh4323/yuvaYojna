import connectdb from "@/config/ConnectDb";
import YuserRegister from "@/model/yuserRegister";



const validateEmail = (email) => {
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone);
};

const validatePassword = (password) => {
  return password && password.length >= 8;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectdb();

    const { fullName, email, phone, age, gender, password } = req.body;

    if (!fullName || !email || !phone || !gender || !password) {
      return res.status(400).json({ error: 'Please fill in all required fields' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    if (!validatePhone(phone)) {
      return res.status(400).json({ error: 'Please enter a valid phone number' });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({ error: 'Password must be at least 8 characters long' });
    }

    if (age && (age < 13 || age > 100)) {
      return res.status(400).json({ error: 'Age must be between 13 and 100' });
    }

    const existingUser = await YuserRegister.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: 'An account with this email already exists' });
    }

    const newUser = new YuserRegister({
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      age: age ? parseInt(age) : null,
      gender: gender.toLowerCase(),
      password: password,
      provider: "credentials",
      isVerified: false
    });

    const savedUser = await newUser.save();

    const userResponse = {
      _id: savedUser._id,
      fullName: savedUser.fullName,
      email: savedUser.email,
      phone: savedUser.phone,
      age: savedUser.age,
      gender: savedUser.gender,
      provider: savedUser.provider,
      isVerified: savedUser.isVerified,
      createdAt: savedUser.createdAt
    };

    return res.status(201).json({
      success: true,
      message: 'Account created successfully',
      user: userResponse
    });

  } catch (error) {
    console.error('Registration error:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({ error: 'An account with this email already exists' });
    }
    
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: validationErrors.join(', ') });
    }

    return res.status(500).json({ error: 'Internal server error. Please try again later.' });
  }
}

export async function POST(request) {
  try {
    await connectdb();

    const body = await request.json();
    const { fullName, email, phone, age, gender, password } = body;

    if (!fullName || !email || !phone || !gender || !password) {
      return Response.json({ error: 'Please fill in all required fields' }, { status: 400 });
    }

    if (!validateEmail(email)) {
      return Response.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    if (!validatePhone(phone)) {
      return Response.json({ error: 'Please enter a valid phone number' }, { status: 400 });
    }

    if (!validatePassword(password)) {
      return Response.json({ error: 'Password must be at least 8 characters long' }, { status: 400 });
    }

    if (age && (age < 13 || age > 100)) {
      return Response.json({ error: 'Age must be between 13 and 100' }, { status: 400 });
    }

    const existingUser = await YuserRegister.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return Response.json({ error: 'An account with this email already exists' }, { status: 400 });
    }

    const newUser = new YuserRegister({
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      age: age ? parseInt(age) : null,
      gender: gender.toLowerCase(),
      password: password,
      provider: "credentials",
      isVerified: false
    });

    const savedUser = await newUser.save();

    const userResponse = {
      _id: savedUser._id,
      fullName: savedUser.fullName,
      email: savedUser.email,
      phone: savedUser.phone,
      age: savedUser.age,
      gender: savedUser.gender,
      provider: savedUser.provider,
      isVerified: savedUser.isVerified,
      createdAt: savedUser.createdAt
    };

    return Response.json({
      success: true,
      message: 'Account created successfully',
      user: userResponse
    }, { status: 201 });

  } catch (error) {
    console.error('Registration error:', error);
    
    if (error.code === 11000) {
      return Response.json({ error: 'An account with this email already exists' }, { status: 400 });
    }
    
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return Response.json({ error: validationErrors.join(', ') }, { status: 400 });
    }

    return Response.json({ error: 'Internal server error. Please try again later.' }, { status: 500 });
  }
}
