import { Specialty } from "@/schemas/advocate";
import { useState } from "react";

const MAX_SPECIALTIES_TO_SHOW = 3;

function SpecialtyTag({ specialty }: { specialty: Specialty }) {
  return (
    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
      {specialty}
    </span>
  );
}

export function Specialties({ specialties }: { specialties: Specialty[] }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="flex flex-wrap gap-1 max-w-xs">
      {specialties
        ?.slice(0, MAX_SPECIALTIES_TO_SHOW)
        .map((specialty, index) => (
          <SpecialtyTag key={index} specialty={specialty} />
        ))}
      {specialties &&
        specialties.length > MAX_SPECIALTIES_TO_SHOW &&
        !showAll && (
          <span
            role="button"
            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200"
            onClick={() => setShowAll(true)}
          >
            +{specialties.length - MAX_SPECIALTIES_TO_SHOW} more
          </span>
        )}
      {specialties &&
        specialties.length > MAX_SPECIALTIES_TO_SHOW &&
        showAll && (
          <>
            {specialties
              .slice(MAX_SPECIALTIES_TO_SHOW)
              .map((specialty, index) => (
                <SpecialtyTag key={index} specialty={specialty} />
              ))}
            <span
              role="button"
              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200"
              onClick={() => setShowAll(false)}
            >
              Show less
            </span>
          </>
        )}
    </div>
  );
}
