// pages/index.tsx
import Head from "next/head";
import Image from "next/image";
import Card from "../components/common/Card";
import Pill from "../components/ui/pill";
import { SAMPLE_LISTINGS, PROPERTYLISTINGSAMPLE } from "../constants";

// export default function Home() {
//   return (
//     <>
//       <Head>
//         <title>ALX Listing App</title>
//       </Head>

//       <main className="flex flex-col">
//         {/* Hero Section */}
//         <section className="relative w-full h-[500px]">
//           <Image
//             src={SAMPLE_LISTINGS[0].image}
//             alt="Hero Background"
//             layout="fill"
//             objectFit="cover"
//             className="brightness-75"
//           />

//           <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
//             <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
//               Find your favorite place here!
//             </h1>
//             <p className="text-lg sm:text-2xl text-white">
//               The best prices for over 2 million properties worldwide.
//             </p>
//           </div>
//         </section>

//         {/* Filter Section */}
//         <section className="mt-8 px-4 sm:px-8">
//           <div className="flex flex-wrap gap-3 justify-center">
//             {PROPERTYLISTINGSAMPLE.map((filter) => (
//               <Pill key={} category={filter.category} />
//             ))}
//           </div>
//         </section>

//         {/* Listing Section */}
//         <section className="mt-10 px-4 sm:px-8">
//           <h2 className="text-2xl font-semibold mb-6 text-center">
//             Explore Amazing Places
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
//             {SAMPLE_LISTINGS.map((listing, index) => (
//               <Card key={index} {...listing} />
//             ))}
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }

// import Pill from "@/components/Pill";
// import PropertyCard from "@/components/PropertyCard";
// import { PROPERTYLISTINGSAMPLE } from "@/constants";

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
        style={{ backgroundImage: "url('../assets/images/List 4.png')" }}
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
