import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";


export async function GET(request:Request,{params}:{params: Promise <{id: "string"}>}){
    const {id} = await params;
    if(!ObjectId.isValid(id)){
        return NextResponse.json(
            {success: false,
                message : "invallid id"
            },{status:400}
        )
    }
    try{
        const objectId = new ObjectId(id);
        const db =  (await clientPromise).db("portfolio");
        const collection= db.collection("projects");
        const project=await collection.findOne({_id:objectId});
        if(!project){
            return NextResponse.json(
                {success:false,
                    message:"Project not found"
                }
                ,{status:404}
            )
        }
        const formattedObject = {...project,_id:project._id.toString()}
        return NextResponse.json(
            {success: true,
                data:formattedObject
            },{status:201}
        )
    }catch(error){
        console.error("Server Erro", error);
    return NextResponse.json({
        success:false,
        message:"Server Error"
    },{status:500})
    }
}
export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
        return NextResponse.json(
            {
                success: false,
                message: "Invalid project id"
            },
            { status: 400 }
        );
    }
    const objectId = new ObjectId(id);
    let body;
    try{
        body = await request.json();
    }
    catch(error){
        console.error("Invallid request",error)
        return NextResponse.json(
            {success:false,
                message:"Invallid Request body"
            },
            {status:400}
        )
    }if (Object.keys(body).length === 0) {
    return NextResponse.json(
        {
            success: false,
            message: "No fields provided for update"
        },
        { status: 400 }
    );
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
if(body.title !==undefined){
    if(typeof body.title!=="string"||body.title.trim()===""){
        return NextResponse.json(
            {success:false,
                mmessage:"Invallid project title "
            },{status:400}
        )
    }
}if(body.description!==undefined){
    if(typeof body.description!=="string"||body.description.trim()===""){
        return NextResponse.json(
            {success:false,
                mmessage:"Invallid project description "
            },{status:400}
        )
    }
}if(body.githubUrl!==undefined){
    if(typeof body.githubUrl !=="string"|| body.githubUrl.trim()===""){
          return NextResponse.json(
            {success:false,
                mmessage:"Invallid project github Url "
            },{status:400}
        )
    }
}if(body.liveUrl !==undefined){
    if(typeof body.liveUrl !=="string"|| body.liveUrl.trim()===""){
          return NextResponse.json(
            {success:false,
                mmessage:"Invallid project live Url"
            },{status:400}
        )
    }
}if(body.technologies!==undefined){
    if(!Array.isArray(body.technologies)||body.technologies.length===0||body.technologies.every((tech:unknown)=>(typeof tech!=="string" && tech.trim()===""))){
          return NextResponse.json(
            {success:false,
                mmessage:"Invallid project technologies"
            },{status:400}
        )
    }
}
const allowedFields = [  "title",
  "description",
  "technologies",
  "githubUrl",
  "liveUrl"
];
const invallid =Object.keys(body).filter(key=>!allowedFields.includes(key))
if(invallid.length>0){
    return NextResponse.json(
        {success:false ,
            message:"unknown key provided"
        }
    )
}
const updateDate :{
      title?: string;
  description?: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
}={}
if(body.title!==undefined){
    updateDate.title=body.title;
}if(body.description!==undefined){
    updateDate.description=body.description;
}if(body.technologies!==undefined){
    updateDate.technologies=body.technologies;
}if(body.githubUrl !==undefined){
    updateDate.githubUrl=body.githubUrl;
}if(body.liveUrl!==undefined){
    updateDate.liveUrl =body.liveUrl;
}
try{
    const db = (await clientPromise).db("portfolio");
    const collection = db.collection("projects");
    const result = await collection.updateOne({_id:objectId},{$set:updateDate})
    if(result.matchedCount===0){
        return NextResponse.json(
            {success:false,
                message:"Not found"
            },{status:404}
        )

    }
    return NextResponse.json(
        {success: true,
            message:"Successfully updated"
        },{status:201}
    )
}catch(error){
    console.error("Server error, ",error)
    return NextResponse.json(
        {success:false,
            message:"server failed"
        },{status:500}
    )
}
}
export async function DELETE(request:Request,{params}: {params: Promise <{id: string}>}){
    const {id}= await params;
    if(!ObjectId.isValid(id)){
return NextResponse.json({success:false,
    message:"invallid id"
},{status:400})
    }

    const objectId = new ObjectId(id);
    try{
        const client = await clientPromise;
        const db = client.db("portfolio");
        const collection = db.collection("projects");
        const result = await collection.deleteOne({_id:objectId});
        if(result.deletedCount===0){
            return NextResponse.json({success:false,
                message:"id not found"
            },
        {status:404})
        }
        return NextResponse.json(
            {success:true,
                message:`Succesfully deleted `
            },
            {status:200}
        )
    }catch(error){
        console.error("Server Error",error)
        return NextResponse.json(
            {success:false,
                message:"Server Erro"
            },
        {status:500})
    }
}