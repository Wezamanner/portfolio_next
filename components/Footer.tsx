
export default function Footer() {
    return (
        <footer className="footer-section w-full bg-gray-950 py-12 text-white">

            <div className="mx-auto max-w-6xl px-4">

                <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:grid-cols-3">

                    {/* About */}
                    <div>
                        <h5 className="mb-4 text-xl font-bold">
                            Wezir Muhammed
                        </h5>

                        <p className="max-w-sm leading-relaxed text-gray-400">
                            Software Engineering Student @ Jimma University,
                            Ethiopia.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <a href="#about" className="text-gray-400 transition hover:text-white">
                                    About
                                </a>
                            </li>

                            <li>
                                <a href="#projects" className="text-gray-400 transition hover:text-white">
                                    Projects
                                </a>
                            </li>

                            <li>
                                <a href="#services" className="text-gray-400 transition hover:text-white">
                                    Services
                                </a>
                            </li>

                            <li>
                                <a href="#experience" className="text-gray-400 transition hover:text-white">
                                    Experience
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social links */}
                    <div>
                        <p className="mb-5 font-medium">
                            Let&apos;s Connect — Reach Out On Any Of These
                        </p>

                        <div className="flex items-center gap-4">

                            <a
                                href="https://www.linkedin.com/in/wezir-muhammed-59421a379"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 text-gray-400 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white"
                            >
                                in
                            </a>

                            <a
                                href="https://github.com/Wezamanner"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 text-gray-400 transition hover:border-white hover:bg-white hover:text-gray-950"
                            >
                                GH
                            </a>

                            <a
                                href="https://t.me/wezamanner"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Telegram"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 text-gray-400 transition hover:border-sky-500 hover:bg-sky-500 hover:text-white"
                            >
                                TG
                            </a>

                            <a
                                href="#top"
                                aria-label="Back to top"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 text-gray-400 transition hover:border-white hover:bg-white hover:text-gray-950"
                            >
                                ↑
                            </a>

                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className="mt-12 border-t border-gray-800 pt-6 text-center">
                    <p className="text-sm text-gray-500">
                        © 2026 Wezir Muhammed. All rights reserved.
                    </p>
                </div>

            </div>

        </footer>
    );
}
