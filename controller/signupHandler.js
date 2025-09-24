import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import Users from "../models/Users.js"
import crypto from "crypto";
import nodemailer from "nodemailer";

export const signupHandler = async (req, res) => {
  console.log(req.body,"rrrrrrrrrrrrrrrrr");
    try {
        let { username, email, password} = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log(hashedPassword,"hhhhhhhhhh");

        const existuser = await Users.findOne({email});
        console.log(existuser,"...................")
        if (existuser) {
            return res.status(409).send("user already exist");
        }

      const newUser = new Users({
      username: username,
      email: email,
      password: hashedPassword,
    });

        await newUser.save();

        res.json({ message: "Signup successful" });
    } 
    catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};



export const loginHandler = async (req, res) => {
     try{
        const { email,password} = req.body;
        const user = await Users.findOne({email})
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
 
        const PasswordValid = await bcrypt.compare(password, user.password);
         if (!PasswordValid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
 

   const token = jwt.sign(
      { id: user._id, email: user.email }, 
      process.env.SECRET_KEY,  
      { expiresIn: "1h" }       
    );
      
      res.cookie("token", token, {
      httpOnly: true,
      secure: false,  
      sameSite: "strict",
    });
 
        res.json({ message: `Welcome ${user.username}!`, email: user.email });
 }
catch{
    res.status(500).json({message: "Internal Server Error" });
}
}




export const forgotPassword = async (req, res) => {
   try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const user = await Users.findOne({ email });
 
    if (!user) return res.status(404).json({ message: "User not found" });

    const token = crypto.randomBytes(20).toString("hex");
    console.log(token,"its generated random token");

    user.resetPasswordToken = token;
    user.resetPasswordExpire = Date.now() + 3600000; // 1 hour
    await user.save();

     const resetUrl = `http://localhost:3000/reset.html?token=${token}`;
     console.log(resetUrl,"ye vo bheja hua link h ")
 
     const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    console.log("ye trans bnaaya mnne",transporter);
     const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Password Reset - Bla Bla App",
      text: `You requested a password reset.\n\nClick this link to reset your password:\n\n${resetUrl}\n\nIf you didn't request this, ignore this email.`,
      html: `<p>You requested a password reset.</p><p>Click <a href="${resetUrl}">here</a> to reset your password. This link expires in 1 hour.</p>`
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: "Reset link sent to your email" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;
    if (!password) return res.status(400).json({ message: "Password is required" });

    const user = await Users.findOne({
      resetPasswordToken: token,
      resetPasswordExpire: { $gt: Date.now() }
    });

    if (!user) return res.status(400).json({ message: "Invalid or expired token" });

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.json({ message: "Password reset successful!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};




export const getName = async (req,res)=>{
    try{
    const user = await Users.findOne( {email : req.user.email});
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({name : user.username,email :user.email});

    }
    catch{
        res.status(500).json("error in getting name");
    }
}
