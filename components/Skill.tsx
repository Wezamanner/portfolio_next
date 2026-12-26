
import type { Skill } from "@/types/skill";
import type { SkillWithId } from "@/types/skill";

interface SkillProps {
    skills: SkillWithId[];
}

export default function Skill({ skills }: SkillProps) {
    return (
        <section className="skills-section w-full py-16" id="skills">
            <div className="mx-auto max-w-6xl px-4">

                {/* Section heading */}
                <div className="mb-12">
                    <p className="mb-3 text-sm font-medium text-gray-500">
                        ⊕ My Skills
                    </p>

                    <h2 className="text-3xl font-bold md:text-4xl">
                        Technologies I Work With
                    </h2>
                </div>

                {/* Skills grid */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {skills.map((skill) => (
                        <div
                            key={skill.name}
                            className="h-full rounded-2xl border border-gray-200 bg-dark p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
                        >

                            {/* Skill icon / initials */}
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-200 text-2xl font-bold text-gray-800">
                                {skill.name.slice(0, 2).toUpperCase()}
                            </div>

                            {/* Skill name */}
                            <h3 className="mb-4 text-xl font-bold">
                                {skill.name}
                            </h3>

                            {/* Description */}
                            <p className="mb-6 leading-relaxed text-gray-600">
                                {skill.description}
                            </p>

                            {/* Technologies */}
                            <div className="mb-6 flex flex-wrap gap-2">
                                {skill.technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="rounded-full bg-dark-100 px-3 py-1 text-sm"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>

                            {/* Experience */}
                            <p className="text-sm text-gray-500">
                                Experience: {skill.experience} years
                            </p>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
