import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
 try{
    const client = await clientPromise;
 await client.db("portfolio").command({ping:1});
 return NextResponse.json({
   success: true,
            message: "MongoDB connected successfully!"
        });
 }  catch(error){
    console.error("MongoDB connection failed:", error);
return NextResponse.json({
    sucess:false,
    message:"Database connection failed"
},{
    status:500
})
 } 
}