import Image from "next/image";

export default function Logo({ className = "h-10 w-10" }) {
  return (
    <Image
      src="/userzon.jpeg"
      alt="Uverzon logo"
      width={40}
      height={40}
      className={`rounded-lg object-cover ${className}`}
      priority
    />
  );
}
