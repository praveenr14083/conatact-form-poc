import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function ContactForm({ data, onChange }) {
  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-2xl">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Contact Us</h2>

      <form className="space-y-4">
        <div className="grid gap-1">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            value={data.name}
            onChange={onChange}
            placeholder="Enter your name"
          />
        </div>

        <div className="grid gap-1">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={data.email}
            onChange={onChange}
            placeholder="Enter your email"
          />
        </div>

        <div className="grid gap-1">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={data.phone}
            onChange={onChange}
            placeholder="Enter your phone number"
          />
        </div>

        <div className="grid gap-1">
          <Label htmlFor="subject">Subject</Label>
          <Input
            id="subject"
            name="subject"
            value={data.subject}
            onChange={onChange}
            placeholder="Enter subject"
          />
        </div>

        <div className="grid gap-1">
          <Label htmlFor="service">Service</Label>
          <Select
            onValueChange={(value) =>
              onChange({ target: { name: "service", value } })
            }
            value={data.service}
          >
            <SelectTrigger id="service" className="w-full">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Web Development">Web Development</SelectItem>
              <SelectItem value="Mobile App Development">
                Mobile App Development
              </SelectItem>
              <SelectItem value="UI/UX Design">UI/UX Design</SelectItem>
              <SelectItem value="Digital Marketing">
                Digital Marketing
              </SelectItem>
              <SelectItem value="Video Editing">Video Editing</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-1">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            rows={4}
            value={data.message}
            onChange={onChange}
            placeholder="Write your message here..."
          />
        </div>
      </form>
    </div>
  );
}
