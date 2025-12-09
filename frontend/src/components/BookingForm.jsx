import { useEffect, useState } from "react";
import { getPricingRules, createBooking, checkAvailability } from "../services/bookingService";

export default function BookingForm({ selectedSlot }) {
  const [rules, setRules] = useState({});
  const [courtId, setCourtId] = useState("");
  const [rackets, setRackets] = useState(0);
  const [coach, setCoach] = useState(false);
  const [livePrice, setLivePrice] = useState(0);

  useEffect(() => {
    getPricingRules().then((res) => setRules(res.data));
  }, []);

  const calculatePrice = () => {
    let price = 10; // base

    const hour = parseInt(selectedSlot.split(":")[0]);

    // weekend rule
    const day = new Date().getDay();
    if (rules.weekend && (day === 0 || day === 6)) {
      price += rules.weekend.surcharge;
    }

    // peak rule
    if (rules.peak && hour >= rules.peak.start && hour < rules.peak.end) {
      price *= rules.peak.multiplier;
    }

    price += rackets * 5;
    if (coach) price += 20;

    setLivePrice(price);
  };

  useEffect(() => {
    calculatePrice();
  }, [rackets, coach, selectedSlot, rules]);

  const submitBooking = async () => {
    const startTime = new Date();
    startTime.setHours(parseInt(selectedSlot.slice(0, 2)));

    const endTime = new Date(startTime);
    endTime.setHours(startTime.getHours() + 1);

    const availability = await checkAvailability({
      courtId,
      startTime,
      endTime
    });

    if (!availability.data.available) {
      alert("Court/coach/equipment not available");
      return;
    }

    await createBooking({
      courtId,
      startTime,
      endTime,
      rackets,
      coach,
      totalPrice: livePrice
    });

    alert("Booking Confirmed!");
  };

  return (
    <div className="mt-6 p-4 border rounded bg-white">
      <h3 className="font-bold text-lg mb-2">Booking Form</h3>

      <label>Court ID</label>
      <input
        type="text"
        className="border p-2 w-full mb-2"
        onChange={(e) => setCourtId(e.target.value)}
      />

      <label>Rackets</label>
      <input
        type="number"
        className="border p-2 w-full mb-2"
        value={rackets}
        onChange={(e) => setRackets(Number(e.target.value))}
      />

      <label>
        <input
          type="checkbox"
          onChange={(e) => setCoach(e.target.checked)}
        />{" "}
        Add Coach (+$20)
      </label>

      <div className="mt-4 font-bold text-xl">
        Live Price: <span className="text-green-600">${livePrice}</span>
      </div>

      <button
        onClick={submitBooking}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Confirm Booking
      </button>
    </div>
  );
}
