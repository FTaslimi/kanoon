import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Handshake, Building2, Heart } from "lucide-react"
import { VolunteerForm } from "@/components/volunteer-form"

export default function GetInvolvedPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <Image
          src="/images/get-involved-hero.jpg"
          alt="Get Involved"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-4">Get Involved</h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Join us in preserving and celebrating Persian culture. There are many ways to contribute and make a
            difference in our community.
          </p>
        </div>
      </section>

      {/* Ways to Support Cards */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#0F172A] font-serif mb-4">Ways to Support</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From financial support to strategic partnerships, your involvement helps us grow and serve our community
            better.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Sponsorship Card */}
          <Card className="flex flex-col h-full hover:shadow-lg transition-shadow border-t-4 border-t-[#C53030]">
            <CardHeader>
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-[#C53030]" />
              </div>
              <CardTitle className="text-xl font-bold">Sponsorship</CardTitle>
              <CardDescription>For businesses and organizations</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-gray-600 leading-relaxed">
                Showcase your brand to our engaged community while supporting cultural preservation. We offer various
                sponsorship tiers for our annual events, festivals, and educational programs.
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-[#0F172A] hover:bg-[#1E293B]" asChild>
                <Link href="/contact">Become a Sponsor</Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Partner with Us Card */}
          <Card className="flex flex-col h-full hover:shadow-lg transition-shadow border-t-4 border-t-[#C53030]">
            <CardHeader>
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                <Handshake className="w-6 h-6 text-[#C53030]" />
              </div>
              <CardTitle className="text-xl font-bold">Partner With Us</CardTitle>
              <CardDescription>Collaboration opportunities</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-gray-600 leading-relaxed">
                We welcome collaborations with universities, cultural groups, and non-profits. Let's work together to
                create meaningful cultural exchanges and educational opportunities for the broader community.
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-[#0F172A] hover:bg-[#1E293B]" asChild>
                <Link href="/contact">Explore Partnerships</Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Donate Card */}
          <Card className="flex flex-col h-full hover:shadow-lg transition-shadow border-t-4 border-t-[#C53030]">
            <CardHeader>
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-[#C53030]" />
              </div>
              <CardTitle className="text-xl font-bold">Donate</CardTitle>
              <CardDescription>Support our mission directly</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-gray-600 leading-relaxed">
                Your tax-deductible donations directly fund our Farsi school, cultural events, and community outreach
                programs. Every contribution helps us keep Persian heritage alive in Atlanta.
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-[#C53030] hover:bg-[#A02020]" asChild>
                <Link href="/donate">Make a Donation</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Volunteer Section (Imported Form) */}
      <div id="volunteer">
        <VolunteerForm />
      </div>
    </main>
  )
}
