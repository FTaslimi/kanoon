import Image from "next/image"
import { Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function EventsSection() {
  const events = [
    {
      id: 1,
      title: "Nowruz Celebration 2025",
      date: "March 20, 2025",
      time: "6:00 PM - 11:00 PM",
      location: "Grand Ballroom, Atlanta",
      image: "/nowruz-celebration.jpg",
      category: "Festival",
    },
    {
      id: 2,
      title: "Persian Classical Music Concert",
      date: "April 15, 2025",
      time: "7:30 PM - 9:30 PM",
      location: "Kanoon Cultural Hall",
      image: "/persian-music-concert.jpg",
      category: "Music",
    },
    {
      id: 3,
      title: "Poetry Night: Rumi & Hafez",
      date: "May 05, 2025",
      time: "5:00 PM - 7:00 PM",
      location: "Main Library",
      image: "/persian-poetry-book.jpg",
      category: "Literature",
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">Upcoming Events</h2>
          <Button
            variant="outline"
            className="text-[#C53030] border-[#C53030] hover:bg-[#C53030] hover:text-white bg-transparent"
          >
            View All Events
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <Card
              key={event.id}
              className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-none shadow-md"
            >
              <div className="relative h-48 w-full">
                <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-[#C53030] uppercase tracking-wide">
                  {event.category}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl mb-2">{event.title}</CardTitle>
                <div className="flex items-center text-gray-500 text-sm mb-1">
                  <Calendar className="w-4 h-4 mr-2 text-[#C53030]" />
                  {event.date} | {event.time}
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <MapPin className="w-4 h-4 mr-2 text-[#C53030]" />
                  {event.location}
                </div>
              </CardHeader>
              <CardFooter>
                <Button className="w-full bg-[#C53030] hover:bg-[#A02020]">Get Tickets</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
