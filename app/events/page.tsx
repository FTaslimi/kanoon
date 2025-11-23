import { EventCard } from "@/components/event-card"

export default function EventsPage() {
  const currentEvents = [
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

  const pastEvents = [
    {
      id: 101,
      title: "Yalda Night Celebration 2024",
      date: "December 21, 2024",
      time: "7:00 PM - 12:00 AM",
      location: "Kanoon Cultural Hall",
      image: "/yalda-night.jpg",
      category: "Celebration",
    },
    {
      id: 102,
      title: "Mehregan Fall Festival",
      date: "October 12, 2024",
      time: "11:00 AM - 6:00 PM",
      location: "Piedmont Park",
      image: "/mehregan-festival.jpg",
      category: "Festival",
    },
    {
      id: 103,
      title: "Film Screening: The Salesman",
      date: "September 15, 2024",
      time: "6:30 PM - 9:00 PM",
      location: "Midtown Cinema",
      image: "/film-screening.jpg",
      category: "Film",
    },
  ]

  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 font-serif text-[#C53030]">Events</h1>

        <section className="mb-16">
          <div className="flex items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 font-serif border-l-4 border-[#C53030] pl-4">
              Current & Upcoming Events
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentEvents.map((event) => (
              <EventCard
                key={event.id}
                title={event.title}
                date={event.date}
                time={event.time}
                location={event.location}
                image={event.image}
                category={event.category}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 font-serif border-l-4 border-gray-400 pl-4">Past Events</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastEvents.map((event) => (
              <EventCard
                key={event.id}
                title={event.title}
                date={event.date}
                time={event.time}
                location={event.location}
                image={event.image}
                category={event.category}
                isPast={true}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
