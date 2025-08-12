import { Phone } from "lucide-react";

export function PhoneNumber({ phoneNumber }: { phoneNumber: number }) {
  const areaCode = phoneNumber.toString().slice(0, 3);
  const middleDigits = phoneNumber.toString().slice(3, 6);
  const lastDigits = phoneNumber.toString().slice(6);

  return (
    <div className="flex items-center gap-2">
      <Phone className="h-4 w-4 text-green-500" />
      <span className="text-gray-700 font-mono text-sm">
        ({areaCode}) {middleDigits}-{lastDigits}
      </span>
    </div>
  );
}
