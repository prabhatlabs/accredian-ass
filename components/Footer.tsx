import React from "react";
import Link from "next/link";
import {
    FaFacebookSquare,
    FaLinkedin,
    FaTwitterSquare,
    FaInstagram,
    FaYoutube,
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-white text-zinc-900 pt-16 pb-12">
            <div className="max-w-[1920px] mx-auto px-6">
                {/* Top Section: Logo/Socials and Enquire Button */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10">
                    <div className="flex flex-col gap-6">
                        <Link href="/" className="flex flex-col">
                            <span className="text-4xl font-bold text-blue-600 leading-tight">
                                accredian
                            </span>
                            <span className="text-xs text-zinc-400 font-medium tracking-tight -mt-1">
                                credentials that matter
                            </span>
                        </Link>

                        <div className="flex gap-5 text-zinc-700">
                            <Link
                                href="#"
                                className="hover:text-blue-600 transition-colors"
                            >
                                <FaFacebookSquare size={28} />
                            </Link>
                            <Link
                                href="#"
                                className="hover:text-blue-600 transition-colors"
                            >
                                <FaLinkedin size={28} />
                            </Link>
                            <Link
                                href="#"
                                className="hover:text-blue-600 transition-colors"
                            >
                                <FaTwitterSquare size={28} />
                            </Link>
                            <Link
                                href="#"
                                className="hover:text-blue-600 transition-colors"
                            >
                                <FaInstagram size={28} />
                            </Link>
                            <Link
                                href="#"
                                className="hover:text-blue-600 transition-colors"
                            >
                                <FaYoutube size={28} />
                            </Link>
                        </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-3">
                        <button className="px-10 py-4 bg-blue-600 text-white text-xl font-bold rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                            Enquire Now
                        </button>
                        <p className="text-sm font-bold text-zinc-500">
                            Speak with our Advisor
                        </p>
                    </div>
                </div>

                <hr className="border-zinc-500 mb-12" />

                {/* Middle Section: Links and Contact */}
                <div className="flex flex-col md:flex-row md:justify-between gap-16 md:gap-40 mb-12">
                    {/* Accredian Column */}
                    <div className="flex flex-col gap-6">
                        <h4 className="text-xl font-black">Accredian</h4>
                        <ul className="flex flex-col gap-4 text-lg font-medium text-zinc-700">
                            <li>
                                <Link
                                    href="#"
                                    className="hover:text-blue-600 transition-colors"
                                >
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="#"
                                    className="hover:text-blue-600 transition-colors"
                                >
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="#"
                                    className="hover:text-blue-600 transition-colors"
                                >
                                    Why Accredian
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Us Column */}
                    <div className="flex flex-col gap-6 max-w-xl">
                        <h4 className="text-xl font-black">Contact Us</h4>
                        <div className="flex flex-col gap-4 text-lg font-medium text-zinc-700">
                            <p>
                                <span className="text-zinc-900 font-bold">
                                    Email us:
                                </span>{" "}
                                <Link
                                    href="mailto:enterprise@accredian.com"
                                    className="text-blue-600 hover:underline"
                                >
                                    enterprise@accredian.com
                                </Link>
                            </p>
                            <p className="leading-relaxed">
                                <span className="text-zinc-900 font-bold">
                                    Office Address:
                                </span>{" "}
                                4th Floor, 250, Phase IV, Udyog Vihar, Sector
                                18, Gurugram, Haryana
                            </p>
                        </div>
                    </div>
                </div>

                <hr className="border-zinc-500 mb-8" />

                {/* Bottom Section: Copyright */}
                <div className="text-center">
                    <p className="text-zinc-700 text-lg font-bold">
                        © 2026 Accredian A Brand of FullStack Education Pvt Ltd.
                        All Rights Reserved
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
