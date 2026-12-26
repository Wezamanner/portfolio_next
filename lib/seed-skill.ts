import clientPromise from "./mongodb";
import { mySkills } from "@/data/skill";

export default async function seedSkill(){
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collecion= db.collection("skills");
    const count = await collecion.countDocuments();

    if(count===0){
 const result = await collecion.insertMany(mySkills);

 return {
    insertedCount : result.insertedCount
 };

    }
    return {
        insertedCount: 0,
        message: "Skill collection already exists"
    }

}