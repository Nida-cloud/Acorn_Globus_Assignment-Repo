import { useState } from "react";
import SlotSelector from "../components/SlotSelector";
import BookingForm from "../components/BookingForm";

export default function BookingPage() {
  const [slot, setSlot] = useState("");

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Book a Court</h2>

      <SlotSelector onSelect={setSlot} />

      {slot && (
        <div>
          <h3 className="mt-4">Selected: {slot}</h3>
          <BookingForm selectedSlot={slot} />
        </div>
      )}
    </div>
  );
}
