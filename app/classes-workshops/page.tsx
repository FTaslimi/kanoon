import { ClassCard } from "@/components/class-card"

export default function ClassesWorkshopsPage() {
  const classes = [
    {
      title: "Persian Language",
      description:
        "Master the beauty of Farsi through our comprehensive language program. From alphabet basics to advanced conversation and literature analysis, our courses cater to all proficiency levels.",
      schedule: "Saturdays, 10:00 AM - 12:00 PM",
      instructor: "Dr. Shirin Tehrani",
      image: "/persian-language-class.jpg",
      level: "All Levels",
    },
    {
      title: "Calligraphy (Khoshnevisi)",
      description:
        "Discover the meditative art of Persian calligraphy. Learn the Nasta'liq script, proper pen techniques, and the history of this revered artistic tradition.",
      schedule: "Sundays, 2:00 PM - 4:00 PM",
      instructor: "Master Ali Rezaei",
      image: "/persian-calligraphy.jpg",
      level: "Beginner to Advanced",
    },
    {
      title: "Traditional Music",
      description:
        "Explore the rich soundscape of Persian traditional music (Radif). Instruction available for Setar, Tar, Santoor, and Daf with a focus on theory and performance.",
      schedule: "Tuesdays & Thursdays",
      image: "/persian-music-class.jpg",
      level: "Intermediate",
    },
    {
      title: "Cultural Studies",
      description:
        "Deep dive into Persian history, art, poetry, and cinema. These interactive workshops foster a deeper understanding of Iran's cultural contributions to the world.",
      schedule: "Wednesdays, 6:30 PM",
      instructor: "Guest Lecturers",
      image: "/cultural-studies.jpg",
      level: "Open to All",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/classes-hero.jpg')",
          }}
        />
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-serif">Classes & Workshops</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-100">
            Immerse yourself in the richness of Persian heritage through our educational programs designed for all ages
            and interests.
          </p>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">Our Programs</h2>
            <div className="w-24 h-1 bg-[#C53030] mx-auto rounded-full mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join our community of learners. Whether you want to speak Farsi, play an instrument, or create art, we
              have a class for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {classes.map((cls, index) => (
              <ClassCard key={index} {...cls} />
            ))}
          </div>
        </div>
      </section>

      {/* Registration Info */}
      <section className="bg-white py-16 px-4 border-t">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-2xl font-bold mb-6">Registration Information</h3>
          <p className="text-gray-600 mb-8">
            Classes run on a semester basis (Spring, Summer, Fall). Drop-ins are welcome for select workshops. Members
            receive a 15% discount on all tuition fees.
          </p>
          <div className="flex justify-center gap-4">
            <div className="text-left bg-gray-50 p-6 rounded-lg border border-gray-100 max-w-xs">
              <h4 className="font-bold text-[#C53030] mb-2">Spring Semester</h4>
              <p className="text-sm text-gray-600">Jan 15 - May 20</p>
              <p className="text-sm text-gray-600 mt-1">Registration closes Jan 10</p>
            </div>
            <div className="text-left bg-gray-50 p-6 rounded-lg border border-gray-100 max-w-xs">
              <h4 className="font-bold text-[#C53030] mb-2">Fall Semester</h4>
              <p className="text-sm text-gray-600">Aug 25 - Dec 15</p>
              <p className="text-sm text-gray-600 mt-1">Registration closes Aug 20</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
