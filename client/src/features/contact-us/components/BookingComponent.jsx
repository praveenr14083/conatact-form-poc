import React, { useEffect, useCallback, useMemo } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";

export default function BookingComponent({ data, setData }) {
  // Time slots from 10:00 AM to 9:30 PM
  const timeSlots = useMemo(
    () => [
      "10:00 AM",
      "10:30 AM",
      "11:00 AM",
      "11:30 AM",
      "12:00 PM",
      "12:30 PM",
      "1:00 PM",
      "1:30 PM",
      "2:00 PM",
      "2:30 PM",
      "3:00 PM",
      "3:30 PM",
      "4:00 PM",
      "4:30 PM",
      "5:00 PM",
      "5:30 PM",
    ],
    []
  );

  // Convert time string to Date
  const getTimeAsDate = (timeStr) => {
    const [time, modifier] = timeStr.split(" ");
    let [hours, minutes] = time.split(":");
    hours = parseInt(hours);
    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
  };

  const isToday =
    data.date &&
    new Date(data.date).toDateString() === new Date().toDateString();

  // Filter available time slots (exclude past ones if today)
  const availableTimeSlots = isToday
    ? timeSlots.filter((slot) => getTimeAsDate(slot) > new Date())
    : timeSlots;

  // Check if date is Sunday
  const isBlockedDate = useCallback(
    (date) => date.getDay() === 0, // Sunday
    []
  );

  // Check if date has available slots
  const hasAvailableSlots = useCallback(
    (date) => {
      if (isBlockedDate(date)) return false;
      const checkDate = new Date(date);
      const isCheckToday =
        checkDate.toDateString() === new Date().toDateString();
      if (!isCheckToday) return true;

      const available = timeSlots.filter(
        (slot) => getTimeAsDate(slot) > new Date()
      );
      return available.length > 0;
    },
    [isBlockedDate, timeSlots]
  );

  // Auto-skip blocked or unavailable date
  useEffect(() => {
    if (data.date) {
      const current = new Date(data.date);
      if (!hasAvailableSlots(current)) {
        let nextDay = new Date(current);
        do {
          nextDay.setDate(nextDay.getDate() + 1);
        } while (!hasAvailableSlots(nextDay));
        nextDay.setHours(0, 0, 0, 0);
        setData((prevData) => ({ ...prevData, date: nextDay, time: null }));
      }
    }
  }, [data.date, hasAvailableSlots, setData]);

  return (
    <Card className="w-full max-w-2xl mx-auto p-6 shadow-none bg-white border-0">
      <CardContent className="space-y-6 p-0">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Calendar */}
          <div className="w-full md:w-3/4 space-y-2">
            <div className="w-full border rounded-md p-2 overflow-hidden">
              <Calendar
                mode="single"
                selected={data.date}
                onSelect={(date) => date && setData({ ...data, date })}
                disabled={(date) => {
                  const dateOnly = new Date(date);
                  dateOnly.setHours(0, 0, 0, 0);
                  const todayOnly = new Date();
                  todayOnly.setHours(0, 0, 0, 0);
                  return (
                    dateOnly < todayOnly || // Past days
                    isBlockedDate(dateOnly) || // Sundays
                    !hasAvailableSlots(dateOnly)
                  );
                }}
                className="w-full"
              />
            </div>
          </div>

          {/* Time Slots */}
          <div className="w-full md:w-1/4 space-y-2">
            <div className="grid grid-cols-1 gap-3 max-h-[350px] overflow-y-auto pr-2">
              {availableTimeSlots.map((time) => (
                <Button
                  key={time}
                  type="button"
                  variant={data.time === time ? "default" : "outline"}
                  onClick={() => setData({ ...data, time })}
                  className="w-full"
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Timezone */}
        <div className="space-y-2">
          <Label htmlFor="timezone">Time Zone</Label>
          <Select
            onValueChange={(value) => setData({ ...data, timezone: value })}
            value={data.timezone}
          >
            <SelectTrigger id="timezone" className="w-full">
              <SelectValue placeholder="Select your timezone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="IST">
                (GMT+5:30) India Standard Time
              </SelectItem>
              <SelectItem value="GMT">
                (GMT+0:00) Greenwich Mean Time
              </SelectItem>
              <SelectItem value="EST">
                (GMT-5:00) Eastern Standard Time
              </SelectItem>
              <SelectItem value="PST">
                (GMT-8:00) Pacific Standard Time
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
