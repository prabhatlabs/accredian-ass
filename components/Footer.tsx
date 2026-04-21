import React from "react";
import Link from "next/link";
import { 
  LuFacebook, 
  LuTwitter, 
  LuLinkedin, 
  LuInstagram, 
  LuYoutube
} from "react-icons/lu";

const Footer = () => {
  return (
    <footer className="bg-white text-zinc-900 pt-16 pb-8 border-t border-zinc-100">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
          {/* Brand and Socials */}
          <div className="flex flex-col gap-8 max-w-sm">
            <Link href="/" className="flex flex-col">
              <span className="text-3xl font-bold text-blue-600 leading-tight">accredian</span>
              <span className="text-xs text-zinc-500 font-medium tracking-tight -mt-1">credentials that matter</span>
            </Link>
            
            <div className="flex gap-6">
              <Link href="#" className="text-zinc-800 hover:text-blue-600 transition-colors">
                <LuFacebook size={24} />
              </Link>
              <Link href="#" className="text-zinc-800 hover:text-blue-600 transition-colors">
                <LuLinkedin size={24} />
              </Link>
              <Link href="#" className="text-zinc-800 hover:text-blue-600 transition-colors">
                <LuTwitter size={24} />
              </Link>
              <Link href="#" className="text-zinc-800 hover:text-blue-600 transition-colors">
                <LuInstagram size={24} />
              </Link>
              <Link href="#" className="text-zinc-800 hover:text-blue-600 transition-colors">
                <LuYoutube size={24} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
              {/* Accredian Links */}
              <div className="flex flex-col gap-6">
                <h4 className="text-xl font-black">Accredian</h4>
                <ul className="flex flex-col gap-4 text-lg font-medium text-zinc-600">
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">About</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Blog</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Why Accredian</Link></li>
                </ul>
              </div>

              {/* Contact Us Links */}
              <div className="flex flex-col gap-6 max-w-sm">
                <h4 className="text-xl font-black">Contact Us</h4>
                <ul className="flex flex-col gap-4 text-lg font-medium text-zinc-600">
                    <li className="flex flex-col gap-1">
                        <span className="text-zinc-900">Email us:</span>
                        <Link href="mailto:enterprise@accredian.com" className="text-blue-600 hover:underline">enterprise@accredian.com</Link>
                    </li>
                    <li className="flex flex-col gap-1">
                        <span className="text-zinc-900">Office Address:</span>
                        <span className="leading-relaxed">4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana</span>
                    </li>
                </ul>
              </div>
          </div>

          {/* Enquire Button */}
          <div className="flex flex-col items-center lg:items-end gap-4">
              <button className="px-10 py-4 bg-blue-600 text-white text-lg font-bold rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                Enquire Now
              </button>
              <p className="text-sm font-bold text-zinc-500">Speak with our Advisor</p>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-100 text-center">
          <p className="text-zinc-700 text-lg font-bold">
            © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
