import Link from "next/link"
import Image from "next/image" // imported Image
import { ChevronDown, Youtube } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
              <Image src="/images/logo.png" alt="Kanoon Logo" fill className="object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold leading-none text-black font-serif">Kanoon</span>
              <span className="text-xs text-gray-600">Persian Cultural Center</span>
            </div>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/" className="text-[#C53030] border-b-2 border-[#C53030] pb-1">
            Home
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-[#C53030] transition-colors focus:outline-none">
              Programs <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <Link href="/events" className="w-full">
                  Events
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/classes-workshops" className="w-full">
                  Classes & Workshops
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/special-projects" className="w-full">
                  Special Projects
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-[#C53030] transition-colors focus:outline-none">
              About <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <Link href="/mission-vision" className="w-full">
                  Mission & Vision
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/history" className="w-full">
                  History
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/leadership" className="w-full">
                  Leadership
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/news" className="w-full">
                  News
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/resources" className="w-full">
                  Resources
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="/get-involved" className="hover:text-[#C53030] transition-colors">
            Get Involved
          </Link>
          <Link href="/rental" className="hover:text-[#C53030] transition-colors">
            Rental
          </Link>
          <Link href="/shop" className="hover:text-[#C53030] transition-colors">
            Shop
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button className="bg-[#C53030] hover:bg-[#A02020] text-white rounded-md px-6">Donate</Button>
          <Link href="https://youtube.com" target="_blank" className="text-gray-600 hover:text-[#FF0000]">
            <div className="border border-gray-300 rounded p-1">
              <Youtube className="h-5 w-5" />
            </div>
          </Link>
        </div>
      </div>
    </header>
  )
}
