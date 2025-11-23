import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSignup() {
  return (
    <section className="py-20 bg-[#D32F2F] text-white">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">Stay Connected</h2>
          <p className="text-lg text-white/90 mb-8 max-w-xl mx-auto">
            Subscribe to our newsletter to receive updates about events, programs, and Persian cultural activities
          </p>

          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                type="text"
                placeholder="First Name"
                className="bg-white text-gray-900 border-none h-12 placeholder:text-gray-400 rounded-md"
              />
              <Input
                type="text"
                placeholder="Last Name"
                className="bg-white text-gray-900 border-none h-12 placeholder:text-gray-400 rounded-md"
              />
            </div>

            <Input
              type="email"
              placeholder="Enter your email address"
              className="bg-white text-gray-900 border-none h-12 placeholder:text-gray-400 rounded-md w-full"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                type="tel"
                placeholder="Phone Number"
                className="bg-white text-gray-900 border-none h-12 placeholder:text-gray-400 rounded-md"
              />
              <Input
                type="text"
                placeholder="Zipcode"
                className="bg-white text-gray-900 border-none h-12 placeholder:text-gray-400 rounded-md"
              />
            </div>

            <Button
              type="submit"
              className="bg-white hover:bg-gray-100 text-[#D32F2F] h-12 w-full font-bold text-lg mt-2 transition-colors rounded-md"
            >
              Subscribe
            </Button>
          </form>

          <p className="text-sm text-white/80 mt-6">We respect your privacy and will never share your information.</p>
        </div>
      </div>
    </section>
  )
}
