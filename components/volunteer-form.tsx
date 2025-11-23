"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Heart, Users, Star } from "lucide-react"

export function VolunteerForm() {
  const [charCount, setCharCount] = useState(0)

  return (
    <section className="py-20 bg-[#FDF8F5]">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0F172A] mb-6 font-serif">
            Join Our Volunteer Community
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Help us preserve and share Persian culture with the community. Whether you have a few hours a month or can
            commit to regular activities, your contribution makes a difference.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2">
            {/* Left Column: Info */}
            <div className="p-8 md:p-12 space-y-10">
              <h3 className="text-2xl font-bold text-[#0F172A]">Why Volunteer With Us?</h3>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-[#C53030]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F172A] mb-1">Cultural Impact</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Help preserve and promote Persian heritage for future generations
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#C53030]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F172A] mb-1">Community Building</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Connect with like-minded individuals and build lasting friendships
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                    <Star className="w-5 h-5 text-[#C53030]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F172A] mb-1">Personal Growth</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Develop new skills and gain valuable experience in event organization
                    </p>
                  </div>
                </div>
              </div>

              {/* Opportunities Box */}
              <div className="bg-[#FFF5F5] rounded-xl p-8">
                <h4 className="font-bold text-[#C53030] text-lg mb-4">Volunteer Opportunities</h4>
                <ul className="space-y-3">
                  {[
                    "Event planning and coordination",
                    "Teaching assistance in Farsi School",
                    "Social media and marketing support",
                    "Administrative and office help",
                    "Photography and videography",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-[#7F1D1D]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C53030] mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="p-8 md:p-12 bg-white md:border-l border-gray-100">
              <h3 className="text-2xl font-bold text-[#0F172A] mb-8">Get Started Today</h3>

              <form className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-gray-700 font-medium">
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    className="h-12 bg-white border-gray-200 focus:border-[#C53030] focus:ring-[#C53030]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 font-medium">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    className="h-12 bg-white border-gray-200 focus:border-[#C53030] focus:ring-[#C53030]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-700 font-medium">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    className="h-12 bg-white border-gray-200 focus:border-[#C53030] focus:ring-[#C53030]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profession" className="text-gray-700 font-medium">
                    Profession
                  </Label>
                  <Input
                    id="profession"
                    placeholder="What is your profession?"
                    className="h-12 bg-white border-gray-200 focus:border-[#C53030] focus:ring-[#C53030]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="comments" className="text-gray-700 font-medium">
                    Comments & Interests
                  </Label>
                  <Textarea
                    id="comments"
                    placeholder="Tell us about your interests and how you'd like to help (max 500 characters)"
                    className="min-h-[140px] resize-none bg-white border-gray-200 focus:border-[#C53030] focus:ring-[#C53030]"
                    maxLength={500}
                    onChange={(e) => setCharCount(e.target.value.length)}
                  />
                  <div className="text-xs text-gray-400 mt-1">{charCount}/500 characters</div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-lg font-bold bg-[#D32F2F] hover:bg-[#B71C1C] text-white shadow-md transition-all mt-4"
                >
                  Submit Volunteer Application
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
