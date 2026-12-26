import { seedProjects } from "@/lib/seed-projects";
import { NextResponse } from "next/server";

export async function POST(){

    if(process.env.NODE_ENV!=="development"){
        return NextResponse.json(
            { message: "Not Found" },
        {status: 404})
    }

    try{
        const result = await seedProjects();
        return NextResponse.json(
            {sucess: true,
                message:"Project seeding completed",
                result
            }
        );
    }catch(error){
    console.error("Project seeding failed",error);
    return NextResponse.json(
        {
            sucess: false,
            message:"Project seeding failed"
        },
        {status:500}
    )
}}
