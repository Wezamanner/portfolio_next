
import Image from "next/image";

export default function About() {
    return (
        <section
            className=" about-section relative z-10 min-h-screen w-full bg-[#161a1d] py-20 text-white"
            id="about"
        >
            <div className="mx-auto max-w-6xl px-4">

                {/* Section heading */}
                <div className="mb-12">
                    <p className="font-medium text-[#ed4423]">
                        ⊕ About Me
                    </p>
                </div>

                {/* About content */}
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">

                    {/* Profile image */}
                    <div className="flex justify-center lg:col-span-3 lg:justify-start">
                        <Image
                            src="/profile5.png"
                            alt="Profile portrait"
                            width={400}
                            height={500}
                            className="h-auto w-full max-w-[280px] rounded-2xl object-cover [filter:sepia(50%)_saturate(180%)_contrast(110%)] md:max-h-[40vh] md:w-auto"
                        />
                    </div>

                    {/* About text */}
                    <div className="lg:col-span-9">
                        <h1 className="text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                            I&apos;m a Web Developer turning{" "}
                            <span className="text-[#ed4423]">
                                ideas into reality.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a3a9b5] md:text-lg">
                            I build modern, responsive web applications
                            that combine clean design, efficient code,
                            and seamless user experiences.
                        </p>
                    </div>

                </div>

                {/* Statistics */}
                <div className="mt-16 grid grid-cols-1 gap-8 border-t border-gray-700 pt-10 md:grid-cols-3">

                    <div className="text-center md:border-r md:border-gray-700">
                        <h2 className="text-4xl font-bold text-[#ed4423]">
                            0+
                        </h2>
                        <p className="mt-3 text-[#a3a9b5]">
                            Years of Experience
                        </p>
                    </div>

                    <div className="text-center md:border-r md:border-gray-700">
                        <h2 className="text-4xl font-bold text-[#ed4423]">
                            0+
                        </h2>
                        <p className="mt-3 text-[#a3a9b5]">
                            Successful Launches
                        </p>
                    </div>

                    <div className="text-center">
                        <h2 className="text-4xl font-bold text-[#ed4423]">
                            0+
                        </h2>
                        <p className="mt-3 text-[#a3a9b5]">
                            Projects Delivered
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}
