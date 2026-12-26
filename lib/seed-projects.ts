import  clientPromise from "@/lib/mongodb";
import { myProjects } from "@/data/project";
export async function seedProjects(){
    const client = await clientPromise;
    const db= client.db("portfolio");
    const collection = db.collection("projects");
    const count = await collection.countDocuments();

    if(count===0){
const result = await collection.insertMany(myProjects);
return{
    insertedCount: result.insertedCount
};
    }
    return{
        insertedCount: 0,
        message:"Projects already exist"

    };
}