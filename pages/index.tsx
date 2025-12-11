import Card from "../components/common/Card";
import Pill from "../components/ui/pill";
import { PROPERTYLISTINGSAMPLE } from "../constants";

const filters = [
  "Top Villa",
  "Self Checkin",
  "Free Parking",
  "Luxury",
  "Pet Friendly",
  "Beachfront",
  "City Center",
];

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* HERO SECTION */}
      <section
        className="h-[60vh] bg-cover bg-center rounded-xl flex items-center justify-center text-white text-center px-6 mt-6"
        style={{ backgroundImage: "url('../assets/images/hero.jpg')" }}
      >
        <div className="bg-black bg-opacity-40 p-6 rounded-xl">
          <h1 className="text-4xl md:text-5xl font-bold">
            Find your favorite place here!
          </h1>
          <p className="text-lg md:text-xl mt-3">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </section>

      {/* FILTERS */}
      <section className="mt-8 flex gap-3 overflow-x-auto">
        {filters.map((item) => (
          <Pill key={item} label={item} />
        ))}
      </section>

      {/* LISTING SECTION */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {PROPERTYLISTINGSAMPLE.map((property, index) => (
          <Card key={index} property={property} />
        ))}
      </section>
    </div>
  );
}
