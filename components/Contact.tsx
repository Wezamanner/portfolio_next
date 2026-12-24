
export default function Contact() {
    return (
        <section className="contact-section w-full py-16" id="contact">
            <div className="mx-auto max-w-6xl px-4">

                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">

                    {/* Contact Form */}
                    <div className="lg:col-span-5">
                        <div className="rounded-2xl border border-[#ed4423]-200 bg-dark p-6 shadow-sm md:p-8">

                            <form action="#" method="POST">

                                {/* Name */}
                                <div className="mb-5">
                                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
                                        Name
                                    </label>

                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Enter Your Name"
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                {/* Email */}
                                <div className="mb-5">
                                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter Your Email"
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                {/* Subject */}
                                <div className="mb-5">
                                    <label htmlFor="subject" className="mb-2 block text-sm font-medium text-gray-700">
                                        Subject
                                    </label>

                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        placeholder="Enter Your Subject"
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                {/* Message */}
                                <div className="mb-6">
                                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-700">
                                        Message
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        placeholder="Write Your Message Here"
                                        required
                                        className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full rounded-full bg-[#ed4423] px-6 py-3 font-medium bg text-white transition hover:bg-blue-600"
                                >
                                    Send Message
                                </button>

                            </form>
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="lg:col-span-7">

                        <p className="mb-10 text-lg leading-relaxed text-gray-600">
                            Feel Free To Reach Out To Me Via Email Or
                            Connect With Me On Social Media.
                        </p>

                        <div className="flex flex-col gap-8">

                            {/* Email */}
                            <div className="flex items-center gap-5">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-xl font-bold text-blue-600">
                                    @
                                </div>

                                <div>
                                    <h5 className="mb-1 font-bold">Email</h5>
                                    <a
                                        href="mailto:wezirmuhammed1184@gmail.com"
                                        className="text-gray-600 transition hover:text-blue-600"
                                    >
                                        wezirmuhammed1184@gmail.com
                                    </a>
                                </div>
                            </div>

                            {/* LinkedIn */}
                            <div className="flex items-center gap-5">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-600">
                                    in
                                </div>

                                <div>
                                    <h5 className="mb-1 font-bold">LinkedIn</h5>
                                    <a
                                        href="https://www.linkedin.com/in/wezir-muhammed-59421a379"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-600 transition hover:text-blue-600"
                                    >
                                        linkedin.com/in/wezir-muhammed
                                    </a>
                                </div>
                            </div>

                            {/* GitHub */}
                            <div className="flex items-center gap-5">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-lg font-bold text-gray-800">
                                    GH
                                </div>

                                <div>
                                    <h5 className="mb-1 font-bold">GitHub</h5>
                                    <a
                                        href="https://github.com/Wezamanner"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-600 transition hover:text-blue-600"
                                    >
                                        github.com/wezamanner
                                    </a>
                                </div>
                            </div>

                            {/* Telegram */}
                            <div className="flex items-center gap-5">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-lg font-bold text-sky-600">
                                    TG
                                </div>

                                <div>
                                    <h5 className="mb-1 font-bold">Telegram</h5>
                                    <a
                                        href="https://t.me/wezamanner"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-600 transition hover:text-blue-600"
                                    >
                                        @wezamanner
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
