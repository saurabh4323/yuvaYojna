import YuserRegister from "@/model/yuserRegister";
import { NextResponse } from "next/server";
import connectdb from "@/config/ConnectDb";
import UserProfile from "@/model/userProfile";

export async function GET(request, { params }) {
  const { email } = await params;
  
  try {
    await connectdb();
    
    const user = await YuserRegister.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    
    const userProfile = await UserProfile.findOne({ email });
    if (!userProfile) {
      return NextResponse.json({ message: "User profile not found" }, { status: 404 });
    }
    
    // Return both user credentials and profile data
    return NextResponse.json({
      userProfile: userProfile,
      userCredentials: user,
      success: true
    }, { status: 200 });
    
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}