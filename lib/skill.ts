import clientPromise from "./mongodb";
import { io } from "next/cache";
import { SkillWithId } from "@/types/skill";
export async function getSkills():Promise<SkillWithId[]>{
    await io();
const client = await clientPromise;
const db = client.db("portfolio");
const collection = db.collection("skills");

const skills = await collection.find({}).toArray();

return skills.map((skill)=>( {
    ...skill,
    _id:skill._id.toString()
}))

}