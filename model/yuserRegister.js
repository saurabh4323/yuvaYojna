import mongoose from "mongoose";

const yuserRegisterSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 255
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email"
      ]
    },
    userToken: {
      type: String,
      default: null
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      match: [
        /^[\+]?[1-9][\d]{0,15}$/,
        "Please enter a valid phone number"
      ]
    },
    provider: {
      type: String,
      enum: ["credentials", "google"],
      default: "credentials"
    },
    age: {
      type: Number,
      default: null
    },
    gender:{
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: function() {
        return this.provider === "credentials";
      }
    },
    isVerified: {
      type: Boolean,
      default: false
    },
  },
  {
    timestamps: true,  
    versionKey: false  
  }
);

yuserRegisterSchema.index({ email: 1 }, { unique: true });


const YuserRegister =
  mongoose.models.YuserRegister ||
  mongoose.model("YuserRegister", yuserRegisterSchema);

export default YuserRegister;
