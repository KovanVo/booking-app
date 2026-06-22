type BookingCardProps = {
  booking: any;
};

export default function BookingCard({ booking }: BookingCardProps) {
  return (
    <div className="h-full w-full bg-brand-light border-2 border-brand/50 p-2 rounded-sm gap-1 flex flex-col cursor-pointer">
      <h1 className="flex justify-between">
        <div className="font-medium text-md">{booking.serviceName}</div>
        <div>${booking.price}</div>
      </h1>
      <div className="flex justify-between items-center">
        <div className="text-sm">
          {booking.startAt.toDate().toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
          })}
          -
          {booking.endAt.toDate().toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
          })}
        </div>
        <div>
          <div>{booking.duration} mins</div>
        </div>
      </div>
    </div>
  );
}
