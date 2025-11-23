import Image from "next/image"
import Link from "next/link"

export function SponsorsSection() {
  const sponsors = [
    {
      name: "Dr. Roya Akbar",
      role: "Cosmetic Dentist",
      url: "https://www.radentalstudio.com",
      displayUrl: "www.radentalstudio.com",
      query: "RA Dental Studio Logo",
    },
    {
      name: "Ben Compani",
      role: "CPA Firm",
      url: "#",
      displayUrl: "",
      query: "Ben Compani CPA Firm Logo",
    },
    {
      name: "United Consulting",
      role: "",
      url: "https://www.unitedconsulting.com",
      displayUrl: "www.unitedconsulting.com",
      query: "United Consulting Logo Blue Triangle",
    },
    {
      name: "Floria Izadi",
      role: "770-974-0900",
      url: "tel:7709740900",
      displayUrl: "",
      query: "State Farm Logo woman headshot",
    },
    {
      name: "Techomarket",
      role: "Digital Marketing Agency",
      url: "https://www.techomarket.com",
      displayUrl: "www.techomarket.com",
      query: "Techomarket Logo Red 3D",
    },
    {
      name: "Pourreza Law",
      role: "(770) 988-6248",
      url: "https://www.pourrezalawatl.com",
      displayUrl: "www.pourrezalawatl.com",
      query: "Pourreza Law Logo Gold P",
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12 font-serif">Our Sponsors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sponsors.map((sponsor, i) => (
            <div
              key={i}
              className="bg-black text-white p-8 flex flex-col items-center justify-center text-center hover:scale-105 transition-transform duration-300 min-h-[300px]"
            >
              <div className="relative h-24 w-48 mb-6">
                <Image
                  src={`/.jpg?key=3l3es&height=100&width=200&query=${encodeURIComponent(sponsor.query)}`}
                  alt={`${sponsor.name} Logo`}
                  fill
                  className="object-contain invert"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">{sponsor.name}</h3>
              {sponsor.role && <p className="text-gray-300 mb-4 font-medium">{sponsor.role}</p>}
              {sponsor.displayUrl && (
                <Link
                  href={sponsor.url}
                  className="text-sm text-gray-400 hover:text-white transition-colors uppercase tracking-wider mt-auto"
                >
                  {sponsor.displayUrl}
                </Link>
              )}
              {!sponsor.displayUrl && sponsor.url.startsWith("tel:") && (
                <Link
                  href={sponsor.url}
                  className="text-lg font-bold text-white hover:text-gray-200 transition-colors mt-auto"
                >
                  {sponsor.role}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
