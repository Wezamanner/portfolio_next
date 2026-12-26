export interface Skill{
    name: string;
    description: string;
    technologies: string[];
    experience: number;
}
export interface SkillWithId extends Skill{
    _id: string
}