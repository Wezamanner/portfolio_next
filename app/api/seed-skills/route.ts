import seedSkill from "@/lib/seed-skill";
import { NextResponse } from "next/server";

export async function POST(){
if(process.env.NODE_ENV!=="development"){
    return NextResponse.json({
        message:"not founf"
    },
{status:404})
}
try{
    const result = await seedSkill();
    return NextResponse.json(
        {success: true,
            message:"skill seeding succeded",
        result},
        
    );
}catch(error){
    console.error("Skill seeding failed ", error)
return NextResponse.json(
    {
        Success: false,
        message : "Skill seeding failed"
    },
    {
        status:500
    }
)
}
}