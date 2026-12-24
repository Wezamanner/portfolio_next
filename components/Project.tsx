
export default function Project() {
    return (
        <section className="project-section w-full py-16" id="projects">

            <div className="mx-auto max-w-6xl px-4">

                {/* Section heading */}
                <div className="mb-10">
                    <p className="text-sm font-medium text-gray-500">
                        ⊕ Projects
                    </p>
                    <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                        My Recent Work
                    </h2>
                </div>

                {/* Projects grid */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {/* Project 1 */}
                    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-dark shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                        <div className="aspect-video w-full bg-gray-100">
                            <iframe
                                src="https://wezamanner.github.io/mohasebr/"
                                title="Mohasebr Agency Preview"
                                loading="lazy"
                                className="h-full w-full border-0"
                            />
                        </div>

                        <div className="flex flex-1 flex-col p-6">

                            <h3 className="mb-3 text-xl font-bold">
                                <a
                                    href="https://github.com/mohasebr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition hover:text-blue-600"
                                >
                                    Mohasebr Agency
                                </a>
                            </h3>

                            <p className="mb-6 flex-1 leading-relaxed text-gray-600">
                                Landing page for Mohasebr Overseas Employment.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <a
                                    href="https://github.com/mohasebr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-900 hover:text-white"
                                >
                                    View Project
                                </a>

                                <a
                                    href="https://wezamanner.github.io/mohasebr/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                                >
                                    Live Demo
                                </a>
                            </div>

                        </div>
                    </div>

                    {/* Project 2 */}
                    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-dark shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                        <div className="aspect-video w-full bg-gray-100">
                            <iframe
                                src="https://wezamanner.github.io/AgrocoreSolution/"
                                title="Agrocore Solution Preview"
                                loading="lazy"
                                className="h-full w-full border-0"
                            />
                        </div>

                        <div className="flex flex-1 flex-col p-6">

                            <h3 className="mb-3 text-xl font-bold">
                                <a
                                    href="https://github.com/Wezamanner/AgrocoreSolution"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition hover:text-blue-600"
                                >
                                    Agrocore Solution
                                </a>
                            </h3>

                            <p className="mb-6 flex-1 leading-relaxed text-gray-600">
                                Landing page for Agrocore Solution.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <a
                                    href="https://github.com/Wezamanner/AgrocoreSolution"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-900 hover:text-white"
                                >
                                    View Project
                                </a>

                                <a
                                    href="https://wezamanner.github.io/AgrocoreSolution/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                                >
                                    Live Demo
                                </a>
                            </div>

                        </div>
                    </div>

                    {/* Project 3 */}
                    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-dark shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                        <div className="aspect-video w-full bg-gray-100">
                            <iframe
                                src="https://jimmacitymunicipality.onrender.com"
                                title="Jimma City Waste Disposal System Preview"
                                loading="lazy"
                                className="h-full w-full border-0"
                            />
                        </div>

                        <div className="flex flex-1 flex-col p-6">

                            <h3 className="mb-3 text-xl font-bold">
                                <a
                                    href="https://github.com/Wezamanner/jimmaCityMunicipality"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition hover:text-blue-600"
                                >
                                    Jimma City Waste Disposal System
                                </a>
                            </h3>

                            <p className="mb-6 flex-1 leading-relaxed text-gray-600">
                                A system that improves the efficiency of waste
                                disposal in Jimma City.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <a
                                    href="https://github.com/Wezamanner/jimmaCityMunicipality"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-900 hover:text-white"
                                >
                                    View Project
                                </a>

                                <a
                                    href="https://jimmacitymunicipality.onrender.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                                >
                                    Live Demo
                                </a>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

        </section>
    );
}
