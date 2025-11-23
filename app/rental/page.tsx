import Image from "next/image"
import { RentalForm } from "@/components/rental-form"

export default function RentalPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-20">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/elegant-event-hall.jpg"
            alt="Event Hall Background"
            fill
            className="object-cover opacity-40"
          />
        </div>
        <div className="container relative mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Event Rental in Norcross</h1>
          <div className="flex flex-wrap justify-center gap-6 text-lg md:text-xl font-medium">
            <span className="flex items-center gap-2">
              <span className="bg-[#C53030] rounded-full p-1 w-2 h-2"></span>
              Capacity 250
            </span>
            <span className="flex items-center gap-2">
              <span className="bg-[#C53030] rounded-full p-1 w-2 h-2"></span>
              Full Kitchen
            </span>
            <span className="flex items-center gap-2">
              <span className="bg-[#C53030] rounded-full p-1 w-2 h-2"></span>
              Ample Parking
            </span>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative h-64 rounded-lg overflow-hidden shadow-lg group">
            <Image
              src="/banquet-hall-setup.jpg"
              alt="Main Hall Setup"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden shadow-lg group">
            <Image
              src="/commercial-kitchen.jpg"
              alt="Kitchen Facilities"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden shadow-lg group">
            <Image
              src="/event-decoration.jpg"
              alt="Event Decorations"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <RentalForm />
          </div>
        </div>
      </section>
    </div>
  )
}
