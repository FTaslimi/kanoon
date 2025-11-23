import Image from "next/image"
import { Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface EventProps {
  title: string
  date: string
  time: string
  location: string
  image: string
  category: string
  isPast?: boolean
}

export function EventCard({ title, date, time, location, image, category, isPast = false }: EventProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-none shadow-md flex flex-col h-full">
      <div className="relative h-48 w-full">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className={`object-cover ${isPast ? "grayscale" : ""}`}
        />
        <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-[#C53030] uppercase tracking-wide">
          {category}
        </div>
      </div>
      <CardHeader className="flex-grow">
        <CardTitle className="text-xl mb-2">{title}</CardTitle>
        <div className="flex items-center text-gray-500 text-sm mb-1">
          <Calendar className="w-4 h-4 mr-2 text-[#C53030]" />
          {date} | {time}
        </div>
        <div className="flex items-center text-gray-500 text-sm">
          <MapPin className="w-4 h-4 mr-2 text-[#C53030]" />
          {location}
        </div>
      </CardHeader>
      <CardFooter>
        <Button
          className="w-full bg-[#C53030] hover:bg-[#A02020]"
          disabled={isPast}
          variant={isPast ? "secondary" : "default"}
        >
          {isPast ? "Event Ended" : "Get Tickets"}
        </Button>
      </CardFooter>
    </Card>
  )
}
