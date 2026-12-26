import Project from "@/components/Project";
import { getProjects } from "@/lib/project";
export default async function ProjectPage(){
    const myprojects=await getProjects();
    return (
        <Project  projects={myprojects}/>
    )
}