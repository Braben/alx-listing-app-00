import React from "react";
import { CardProps, PropertyProps } from "../../interfaces";

const Card: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer border border-gray-100">
      <img
        src={property.image}
        className="h-56 w-full object-cover"
        alt={property.name}
      />

      <div className="p-4">
        <h2 className="font-bold text-lg">{property.name}</h2>

        <p className="text-gray-600">
          {property.address.city}, {property.address.country}
        </p>

        <p className="text-yellow-500 font-semibold mt-1">
          ⭐ {property.rating}
        </p>

        <p className="mt-2 text-blue-600 font-bold text-xl">
          ${property.price}
          <span className="text-sm text-gray-400 ml-2">/ night</span>
        </p>
      </div>
    </div>
  );
};

export default Card;

// import { PropertyProps } from "@/interfaces";

// const PropertyCard: React.FC<{ property: PropertyProps }> = ({ property }) => {
//   return (
//     <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
//       <img
//         src={property.image}
//         className="h-56 w-full object-cover"
//         alt={property.name}
//       />

//       <div className="p-4">
//         <h2 className="font-bold text-lg">{property.name}</h2>

//         <p className="text-gray-600">
//           {property.address.city}, {property.address.country}
//         </p>

//         <p className="text-yellow-500 font-semibold mt-1">
//           ⭐ {property.rating}
//         </p>

//         <p className="mt-2 text-blue-600 font-bold text-xl">
//           ${property.price}
//           <span className="text-sm text-gray-400 ml-2">/ night</span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default PropertyCard;
