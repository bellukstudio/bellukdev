import Image from "next/image";

export function HeroImage({ src, alt }: { src: string | null; alt: string }) {
  if (!src) {
    return <div className="relative h-64 w-64 shrink-0 rounded-[2rem] border border-black/10 bg-[#e9e4da] md:h-80 md:w-80"/>;
  }
  return (
    <div className="relative h-64 w-64 shrink-0 md:h-80 md:w-80">
      <div className="absolute -inset-3 rotate-6 rounded-[2rem] bg-[#c6e45b]"/>
      <div className="absolute -inset-1 -rotate-3 rounded-[2rem] border border-black/10 bg-white"/>
      <div className="relative h-full w-full rotate-2 overflow-hidden rounded-[1.8rem] border-[5px] border-white shadow-[0_25px_60px_rgba(35,33,26,.2)]">
        <Image src={src} alt={alt} fill className="object-cover" priority/>
      </div>
    </div>
  );
}