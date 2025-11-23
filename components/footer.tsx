import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                <Image src="/images/logo.png" alt="Kanoon Logo" fill className="object-cover" />
              </div>
              <span className="text-xl font-bold text-white font-serif">Kanoon</span>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Kanoon is dedicated to preserving and promoting Persian culture, art, and heritage within the Atlanta
              community and beyond.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#C53030] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#C53030] transition-colors">
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-[#C53030] transition-colors">
                  Educational Programs
                </Link>
              </li>
              <li>
                <Link href="/membership" className="hover:text-[#C53030] transition-colors">
                  Membership
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:text-[#C53030] transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C53030] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Programs</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="hover:text-[#C53030] transition-colors">
                  Language Classes
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#C53030] transition-colors">
                  Music Workshops
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#C53030] transition-colors">
                  Art Gallery
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#C53030] transition-colors">
                  Film Festivals
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#C53030] transition-colors">
                  Youth Committee
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#C53030] shrink-0" />
                <span>
                  3146 Reps Miller Rd NW,
                  <br />
                  Norcross, GA 30071
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#C53030] shrink-0" />
                <span>(404) 303-3030</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#C53030] shrink-0" />
                <span>info@atlantapcc.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Kanoon Persian Cultural Center. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
