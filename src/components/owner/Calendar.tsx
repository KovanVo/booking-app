"use client";

import { hours, weekDays } from "@/lib/constants";
import BookingCard from "./BookingCard";

type CalendarProps = {
  bookings: any[];
};

export default function Calendar({ bookings }: CalendarProps) {
  const TIME_COLUMN_WIDTH = 120;
  const DAY_COLUMN_WIDTH = 205;

  const CALENDAR_WIDTH = TIME_COLUMN_WIDTH + DAY_COLUMN_WIDTH * 7;

  return (
    <div className="relative min-w-max">
      <div
        className="grid"
        style={{
          width: CALENDAR_WIDTH,
          gridTemplateColumns: `${TIME_COLUMN_WIDTH}px repeat(7, ${DAY_COLUMN_WIDTH}px)`,
        }}
      >
        <div>
          <div className="h-20 sticky top-0 bg-brand-light z-10 "></div>
          {hours.map((hour) => (
            <div
              key={hour}
              className="h-20 border-b-2 border-brand-dark/30 flex justify-end items-start pr-2 pt-1 bg-brand/70 font-bold text-brand-dark"
            >
              {hour}:00
            </div>
          ))}
        </div>

        {weekDays.map((day) => (
          <div key={day} className="border-brand relative items-center">
            <div className="h-20 sticky top-0 z-10 flex items-center justify-center bg-sky-100  font-bold text-brand">
              {day}
            </div>

            {hours.map((hour) => (
              <div
                key={hour}
                className="h-20 border-b-2 border-l-2 border-brand-dark/8 "
              />
            ))}
          </div>
        ))}
      </div>

      {bookings.map((booking) => {
        const start = booking.startAt.toDate();
        const end = booking.endAt.toDate();

        const dayIndex = (start.getDay() + 6) % 7;
        const HEADER_HEIGHT = 80;

        const START_HOUR = 9;
        const ROW_HEIGHT = 80;

        const durationMinutes = (end.getTime() - start.getTime()) / 1000 / 60;

        const height = (durationMinutes / 60) * ROW_HEIGHT;

        const top =
          HEADER_HEIGHT +
          (start.getHours() - START_HOUR) * ROW_HEIGHT +
          (start.getMinutes() / 60) * ROW_HEIGHT;

        const left = TIME_COLUMN_WIDTH + dayIndex * DAY_COLUMN_WIDTH + 4;

        return (
          <div
            key={booking.id}
            className="absolute overflow-hidden"
            style={{
              top,
              left,
              height,
              width: DAY_COLUMN_WIDTH - 7,
            }}
          >
            <BookingCard booking={booking} />
          </div>
        );
      })}
    </div>
  );
}
