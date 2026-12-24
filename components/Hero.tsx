
import Image from "next/image";

export default function Hero() {
    return (
        <section className="hero sticky top-0 z-0 min-h-screen w-full overflow-hidden bg-[#080303] pt-[120px]">

            <div className="relative z-[3] mx-auto min-h-[90vh] max-w-6xl px-4">

                <div className="grid min-h-[90vh] grid-cols-1 items-center gap-12 lg:grid-cols-12">

                    {/* Hero content */}
                    <div className="relative z-[3] w-full py-10 text-[azure] max-[992px]:mt-20 max-[992px]:pt-20 lg:col-span-7">

                        <h1 className="text-[clamp(45px,5vw,85px)] leading-[1.15] tracking-[-3px]">
                            Hi, I&apos;m Wezir.
                            <br />
                            Building Beautiful
                            <br />

                            <span className="font-serif font-bold italic text-[#ed4423]">
                                And Responsive Websites
                            </span>
                        </h1>

                        <p className="mt-6 max-w-[600px] text-xl leading-[1.6] text-[azure]">
                            I build modern, responsive web applications that
                            combine clean design, efficient code, and seamless
                            user experiences.
                        </p>

                        {/* Hero buttons */}
                        <div className="mt-[45px] flex flex-wrap items-center gap-[30px]">

                            <a
                                href="#contact"
                                className="border border-black bg-[#ed4423] px-7 py-4 font-medium text-white transition duration-300 hover:bg-orange-600"
                            >
                                Let&apos;s Build Together
                            </a>

                            <a
                                href="#projects"
                                className="text-[azure] transition duration-300 hover:text-[#ed4423]"
                            >
                                Explore Projects →
                            </a>

                        </div>
                    </div>

                    {/* Hero image */}
                    <div className="relative flex h-screen items-end justify-center lg:col-span-5 max-[992px]:pointer-events-none max-[992px]:absolute max-[992px]:inset-0 max-[992px]:z-[1] max-[992px]:h-full max-[992px]:w-full">

                        <Image
                            src="/profile4.png"
                            alt="My profile picture"
                            width={450}
                            height={550}
                            priority
                            className="absolute bottom-0 right-[-80px] h-screen w-auto max-w-none origin-bottom-right scale-[1.25] object-contain object-bottom max-[992px]:right-0 max-[992px]:h-[75%] max-[992px]:max-w-full max-[992px]:scale-100 max-[992px]:opacity-[0.65]"
                        />

                    </div>

                </div>
            </div>
        </section>
    );
}
