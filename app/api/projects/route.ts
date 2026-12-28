import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(request:Request){
let body;
try{
    body = await request.json();
}catch(error){
    console.error("Invallid request",error);
    return NextResponse.json(
        {success:false,
            message:"invallid request body"
        },
        {status:400}
    )
}
if (
    typeof body !== "object" ||
    body === null ||
    Array.isArray(body)
) {
    return NextResponse.json(
        {
            success: false,
            message: "Request body must be an object"
        },
        { status: 400 }
    );
}
if(typeof body.title !=="string" ||body.title.trim()===""){
return NextResponse.json(
    {success:false,
        message:"invallid title"
    },{status:400}
)

}
if(typeof body.description !=="string" || body.description.trim()===""){
    return NextResponse.json(
        {success:false,
            message:"invallid description"
        },{status:400}
    )
}
if(typeof body.githubUrl!=="string" || body.githubUrl.trim()===""){
    return NextResponse.json(
        {success:false,
            message:"invallid github url"
        },{status:400}
    ) 
}
if(typeof body.liveUrl!=="string"|| body.liveUrl.trim()===""){
    return NextResponse.json(
        {success:false,
            message:"invallid live url"
        },{status:400}
    ) 
}
if (
    !Array.isArray(body.technologies) ||
    body.technologies.length === 0 ||
    !body.technologies.every(
        (tech: unknown) =>
            typeof tech === "string" && tech.trim() !== ""
    )
) {
    return NextResponse.json(
        {
            success: false,
            message: "Invalid technologies"
        },
        { status: 400 }
    );
}
const project = {
    title: body.title.trim(),
    description: body.description.trim(),
    technologies: body.technologies.map(
        (tech: string) => tech.trim()
    ),
    githubUrl: body.githubUrl.trim(),
    liveUrl: body.liveUrl.trim()
};
try{
    const client = clientPromise;
    const db = (await client).db("portfolio");
    const collecion=db.collection("projects");
    const result =await collecion.insertOne(project);
    if(!result.acknowledged){
        return NextResponse.json(
            {success:false,
                message:"not written on the database"
            },{status:500}
        )

    }
    return NextResponse.json(
        {success: true ,
            message: "Successfully added the project",
            result:result
        }
        ,{status:200}
    )
}catch(error){
    console.error("server error", error)
    return NextResponse.json(
        {success:false,
            message:"Server Error "
        },{status:500}
    )
}
}
export async function GET(){
    try{
        const db = (await clientPromise).db("portfolio");
        const collecion = db.collection("projects");
        const projects = await collecion.find({}).toArray();
        const formattedObject = projects.map((project)=>({...project,_id:project._id.toString()}));
        
        return NextResponse.json(
            {success:true,
                data:formattedObject
            },{status:200}
        )
    }catch(error){
        console.error("Server error",error)
        return NextResponse.json(
            {success:false,
            message:"Server failed"
            }
            ,{status:500}
        )
    }
    
}