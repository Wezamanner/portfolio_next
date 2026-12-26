import Skill from "@/components/Skill";
import { getSkills } from "@/lib/skill";
export default async function SkillPage(){
    const mySkills= await getSkills();
    return(
        <Skill  skills={mySkills}/>
    )
}