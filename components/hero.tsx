import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src="/images/persopolis.png" alt="Persepolis Ancient Ruins" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
        <h1 className="mb-4 font-serif text-5xl font-bold md:text-7xl drop-shadow-lg italic">Welcome to Kanoon</h1>
        <p className="mb-6 text-xl font-light md:text-2xl drop-shadow-md">Persian Cultural Center of Atlanta</p>

        <div className="mx-auto max-w-3xl">
          <p className="mb-10 text-lg md:text-xl leading-relaxed drop-shadow-md">
            Preserving and celebrating Persian heritage through community, culture, and connection. Join us for
            authentic cultural experiences, educational programs, and vibrant celebrations.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Button size="lg" className="bg-[#C53030] hover:bg-[#A02020] text-white min-w-[160px] text-lg h-12">
            Explore Events
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-transparent text-white border-white hover:bg-white hover:text-black min-w-[160px] text-lg h-12"
          >
            Our Programs
          </Button>
        </div>
      </div>

      {/* Chat Widget Button */}
      <div className="absolute bottom-8 right-8 z-20">
        <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-6 py-6 shadow-lg flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-headset"
          >
            <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
            <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
          </svg>
          Talk with Us
        </Button>
      </div>
    </section>
  )
}
