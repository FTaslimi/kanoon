import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Users } from "lucide-react"

interface ClassProps {
  title: string
  description: string
  schedule: string
  instructor?: string
  image: string
  level: string
}

export function ClassCard({ title, description, schedule, instructor, image, level }: ClassProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-none shadow-md flex flex-col h-full">
      <div className="relative h-56 w-full">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#C53030] uppercase tracking-wide shadow-sm">
          {level}
        </div>
      </div>
      <CardHeader>
        <CardTitle className="text-2xl mb-2 text-gray-900">{title}</CardTitle>
        <div className="flex items-center text-gray-500 text-sm mb-3 space-x-4">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-2 text-[#C53030]" />
            {schedule}
          </div>
          {instructor && (
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-2 text-[#C53030]" />
              {instructor}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </CardContent>
      <CardFooter className="pt-4 pb-6">
        <Button className="w-full bg-[#C53030] hover:bg-[#A02020] text-white font-semibold py-2 h-auto">
          Register Now
        </Button>
      </CardFooter>
    </Card>
  )
}
