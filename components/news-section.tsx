import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NewsSection() {
  const news = [
    {
      id: 1,
      title: "Kanoon Launches New Language Program",
      date: "Feb 10, 2025",
      excerpt:
        "We are excited to announce our new Farsi language curriculum designed for second-generation Iranian-Americans.",
      image: "/language-class.png",
    },
    {
      id: 2,
      title: "Community Spotlight: Sarah's Story",
      date: "Jan 28, 2025",
      excerpt:
        "Meet Sarah, one of our dedicated volunteers who has been instrumental in organizing our charity drives.",
      image: "/volunteer-portrait.png",
    },
    {
      id: 3,
      title: "Recap: Yalda Night Celebration",
      date: "Dec 22, 2024",
      excerpt: "Thank you to everyone who joined us for a magical night of poetry, pomegranates, and togetherness.",
      image: "/yalda-night.jpg",
    },
    {
      id: 4,
      title: "Art Exhibition: Colors of Persia",
      date: "Nov 15, 2024",
      excerpt: "Explore the vibrant history of Persian art through our latest exhibition featuring local artists.",
      image: "/persian-art.jpg",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">Latest News</h2>
          <Button variant="link" className="text-[#C53030] hover:text-[#A02020] font-semibold">
            Read All News <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative h-48 w-full mb-4 overflow-hidden rounded-lg">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-sm text-[#C53030] font-medium mb-2">{item.date}</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#C53030] transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-2">{item.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
