import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(request:Request){
    let body ;
    try{
    body = await request.json();
    }catch(error){
        console.error("Invallid request ",error)
        return NextResponse.json(
            {
                success:false,
                message:"Invallid request",

            },{status:400
            }
        );
    }
    if(typeof body!== "object"|| body ===null||Array.isArray(body)){
        return NextResponse.json({
            message: "invallid request body"},
        {status:400})
    }
    if(typeof body.name!=="string"||body.name.trim()===""){
         return NextResponse.json({
            message: "Skill name is required"},
        {status:400})
    }
    if(typeof body.description !=="string"||body.description.trim()===""){
         return NextResponse.json({
            message: "Skill description is required"},
        {status:400})
    
    }
   if (
    !Array.isArray(body.technologies)||body.technologies.length === 0 ||
    !body.technologies.every(
        (tech: unknown) =>
            typeof tech === "string" && tech.trim() !== ""
    )
) {
    return NextResponse.json(
        { message: "Technologies must be an array of non-empty strings" },
        { status: 400 }
    );
}
if (
    typeof body.experience !== "number" ||
    !Number.isFinite(body.experience) ||
    body.experience < 0
) {
    return NextResponse.json(
        { message: "Experience must be a valid non-negative number" },
        { status: 400 }
    );
}
    
const skill ={
        name: body.name.trim(),
    description: body.description.trim(),
    technologies: body.technologies.map((tech: string) => tech.trim()),
    experience: body.experience

};
   try{
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collection=db.collection("skills");
    const result = await collection.insertOne(skill);
    return NextResponse.json(
        {
            success:true,
            message:"skill data recieved successfully",
            insertId: result.insertedId.toString()
        }
    );
   }catch(error){
    console.error("Couldnt add to the Database", error);
    return NextResponse.json(
        {success:false,
            message:"Couldnt load data to the database"
        },
        {status:500}
    )
}

}

export async function GET(){
    try{
        const client = await clientPromise;
        const db = client.db("portfolio");
        const collection= db.collection("skills");
        const skills = await collection.find({}).toArray();
        return NextResponse.json(
            {
                success :true,
                data:skills
            }
        );
    }catch(error){
        console.error("couldnt retrive Skills", error);
    return NextResponse.json(
        {sucess: false,
        message:"Couldnt retrieve skills"
        },
        {status:500}
    )
    }
}