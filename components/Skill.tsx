
export default function Skill() {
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

                    {/* HTML & CSS */}
                    <div className="h-full rounded-2xl border border-gray-200 bg-dark p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-2xl font-bold text-orange-600">
                            HTML
                        </div>

                        <h3 className="mb-4 text-xl font-bold">
                            HTML5 & CSS3
                        </h3>

                        <p className="mb-6 leading-relaxed text-gray-600">
                            Building structured, accessible and responsive
                            websites using modern HTML and CSS.
                        </p>

                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">HTML5</span>
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">CSS3</span>
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">Bootstrap</span>
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">Responsive Design</span>
                        </div>
                    </div>

                    {/* JavaScript */}
                    <div className="h-full rounded-2xl border border-gray-200 bg-dark p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100 text-2xl font-bold text-yellow-600">
                            JS
                        </div>

                        <h3 className="mb-4 text-xl font-bold">
                            JavaScript
                        </h3>

                        <p className="mb-6 leading-relaxed text-gray-600">
                            Developing interactive web applications,
                            manipulating the DOM and working with
                            modern JavaScript features.
                        </p>

                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">ES6+</span>
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">DOM</span>
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">OOP</span>
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">Webpack</span>
                        </div>
                    </div>

                    {/* C++ */}
                    <div className="h-full rounded-2xl border border-gray-200 bg-dark p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl font-bold text-blue-600">
                            C++
                        </div>

                        <h3 className="mb-4 text-xl font-bold">
                            C++ Programming
                        </h3>

                        <p className="mb-6 leading-relaxed text-gray-600">
                            Strong foundation in programming fundamentals,
                            data structures and algorithms, with a focus
                            on problem-solving.
                        </p>

                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">C++</span>
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">OOP</span>
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">DSA</span>
                            <span className="rounded-full bg-dark-100 px-3 py-1 text-sm">Problem Solving</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
