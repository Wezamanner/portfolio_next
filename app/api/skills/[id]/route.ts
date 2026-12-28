import { NextResponse } from "next/server";
import {  ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";


export async function GET (request:Request,{params}:{params :Promise <{id :string}>}){
    const {id } =await params;
    if(!ObjectId.isValid(id)){
        return NextResponse.json(
            {success:false,
                message:"Invalid skill id"
            },{status:400}
        )
    }
    try{
    const objectId= new ObjectId(id);
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collecion = db.collection("skills");
    const skill = await collecion.findOne({_id:objectId})
    if(!skill){
        return NextResponse.json(
            {success: false,
                message:"Skill not found"
            },
            {status:404}
        )
    }
    return NextResponse.json(
       {success: true,
        skill:{
            ...skill,
            _id:skill._id.toString()
        }
        }
  
   )
    }catch(error){
        console.error("request failed",error)

        return NextResponse.json(
           {success: false,
                message:"Skillfailed to load"
            },
            {status:500}
        )

    }
  
}
export async function PUT(request:Request,{params}:{params :Promise <{id:string}>}){

    const {id} = await params;
    let body;
    if(!ObjectId.isValid(id)){
return NextResponse.json(
    {success:false,
        message:"invallid id"
    },
    {status:400}
)
    }
    const objectId = new ObjectId(id)
try{
    body = await request.json();
}catch(error){
    console.error(error)
    return NextResponse.json({
        success:false,
        message:"Invallid Request body"
    },
{status:400})
}
    

    if(typeof body !== "object"|| body ===null||Array.isArray(body)){
    return NextResponse.json(
        {success:false,
            message:"Request body must be an object"
        },
        {status:400}
    )
    }
    if(Object.keys(body).length===0){
return NextResponse.json(
    {
        success:false,
        message:"At least one fieldis required"
    },
    {status:400}
)

}
if(body.name!==undefined)
{
if(typeof body.name !== "string"||body.name.trim()===""){
return NextResponse.json(
    {success: false,
        message:"invalid request body"
    },
    {status:400}
)
}
}
if(body.description!== undefined){
    if(typeof body.description!== "string" || body.description.trim()===""){
    return NextResponse.json(
    {success: false,
        message:"invalid request body"
    },
    {status:400}
)
    }
}
if(body.technologies!==undefined){
    if (
    !Array.isArray(body.technologies)||body.technologies.length === 0 ||
    !body.technologies.every(
        (tech: unknown) =>
            typeof tech === "string" && tech.trim() !== ""
    )
) {
     return NextResponse.json(
    {success: false,
        message:"invalid request body"
    },
    {status:400}
)   
    }
}
if(body.experience!==undefined){
if(
    typeof body.experience !== "number" ||
    !Number.isFinite(body.experience) ||
    body.experience < 0
) {
        return NextResponse.json(
    {success: false,
        message:"invalid request body"
    },
    {status:400}
)    
    }
}
const allowedField=[
    "name",
    "description",
    "experience",
    "technologies"
];
const invallidKeys=Object.keys(body).filter(key=> !allowedField.includes(key))
if(invallidKeys.length>0){
    return NextResponse.json(
        {success:false,
            message:"unkown key provided"
        },{status:400}
    )
}
const updateData: {
    name?: string;
    description?: string;
    technologies?: string[];
    experience?: number;
} = {};
if(body.name!==undefined){
    updateData.name= body.name.trim();
}if(body.experience!==undefined){
    updateData.experience=body.experience;
}if(body.description!==undefined){
    updateData.description=body.description.trim();
}if(body.technologies!==undefined){
    updateData.technologies=body.technologies.map((tech:string)=>tech.trim());
}
    try{
    
        const client = await clientPromise;
        const db = client.db("portfolio");
        const collection = db.collection("skills");
        const result = await collection.updateOne({_id:objectId},{$set:updateData})
    if(result.matchedCount===0){
        return NextResponse.json(
            {success: false,
                message:"Skill not found"
            },
            {status:404}
        )
    }
    return NextResponse.json(
    {
        success: true,
        message: "Skill updated successfully"
    },
    { status: 200 }
);
    } catch(error){
        console.error("Server Error , ",error)
        return NextResponse.json(
            {success: false,
             message:"Server Error"
            },
            {status:500}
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
        const collection = db.collection("skills");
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