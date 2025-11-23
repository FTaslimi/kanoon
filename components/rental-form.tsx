import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export function RentalForm() {
  return (
    <div className="bg-transparent p-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-700 italic mb-2">Let's make your next event amazing</h2>
        <p className="text-sm text-gray-600">"*" indicates required fields</p>
      </div>

      <form className="space-y-8">
        {/* Your Info Section */}
        <div className="space-y-4">
          <h3 className="text-2xl text-gray-600 font-normal border-b pb-2">Your Info</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="font-normal text-gray-600">
                First
              </Label>
              <Input id="firstName" className="bg-white border-gray-400 rounded-none h-10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="font-normal text-gray-600">
                Last
              </Label>
              <Input id="lastName" className="bg-white border-gray-400 rounded-none h-10" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="font-normal text-gray-600">
              Email
            </Label>
            <Input id="email" type="email" className="bg-white border-gray-400 rounded-none h-10" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="font-normal text-gray-600">
              Phone Number
            </Label>
            <Input id="phone" type="tel" className="bg-white border-gray-400 rounded-none h-10" />
          </div>
        </div>

        {/* Date of Event Section */}
        <div className="space-y-4">
          <h3 className="text-2xl text-gray-600 font-normal border-b pb-2">Date of Event</h3>

          <div className="w-full md:w-1/3">
            <Input type="text" placeholder="mm/dd/yyyy" className="bg-white border-gray-400 rounded-none h-10" />
          </div>
        </div>

        {/* Type of Event Section */}
        <div className="space-y-4">
          <h3 className="text-2xl text-gray-600 font-normal border-b pb-2">Type of Event</h3>

          <div className="space-y-4">
            <Select>
              <SelectTrigger className="w-full bg-gray-200 border-gray-400 rounded-none h-10 text-gray-600 font-bold">
                <SelectValue placeholder="Corporate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="corporate">Corporate</SelectItem>
                <SelectItem value="wedding">Wedding</SelectItem>
                <SelectItem value="birthday">Birthday</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>

            <Input
              placeholder="Estimated Budget"
              className="bg-gray-100 border-gray-400 rounded-none h-10 placeholder:text-gray-500"
            />

            <div className="space-y-2">
              <Label htmlFor="guests" className="font-bold text-gray-800">
                Number of Guests
              </Label>
              <Input id="guests" className="bg-white border-gray-400 rounded-none h-10" />
            </div>

            <Textarea
              placeholder="Comments..."
              className="bg-white border-gray-400 rounded-none min-h-[150px] resize-y placeholder:text-gray-500"
            />
          </div>
        </div>

        <Button
          type="submit"
          className="w-full bg-black hover:bg-gray-800 text-white font-bold py-6 text-lg rounded-md"
        >
          Submit
        </Button>
      </form>
    </div>
  )
}
