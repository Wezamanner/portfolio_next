import { getProjects } from "@/lib/project";
import { getSkills } from "@/lib/skill";

import Project from "./Project";
import Skill from "./Skill";

export default async function PortfolioData() {
const [mySkills,myprojects]= await Promise.all([
    getSkills(),getProjects()
]);

return (
    <>
    <Skill skills={mySkills}></Skill>
    <Project projects={myprojects}></Project>

    
    </>
)    
}