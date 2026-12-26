import clientPromise from "./mongodb";
import { ProjectWithId } from "@/types/project";
import { io } from "next/cache";
export async function getProjects():Promise <ProjectWithId[]> {
    await io();
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collection = db.collection("projects");
    const projects = await collection.find({}).toArray();
    return projects.map((project)=>({
        ...project,
        _id:project._id.toString()
    }))
    
}

