"use client";
import Image from "next/image";

const companies = [
  { name: "Bestclubsbars", src: "/logos/Bestclubsbars.png" },
  { name: "Chtrak", src: "/logos/Chtrak.png" },
  { name: "Dlgems", src: "/logos/Dlgems.png" },
  { name: "Ftudu", src: "/logos/Ftudu.png" },
  { name: "Hconda", src: "/logos/Hconda.png" },
  { name: "HydebioLabs", src: "/logos/HydebioLabs.png" },
  { name: "Hydepharm", src: "/logos/Hydepharm.png" },
  { name: "mygainpacking-logo", src: "/logos/mygainpacking-logo.svg" },
  { name: "Neverlandlimo", src: "/logos/Neverlandlimo.png" },
  { name: "Purernutri", src: "/logos/Purernutri.png" },
  { name: "Rrstation", src: "/logos/Rrstation.png" },
  { name: "Ssichn", src: "/logos/Ssichn.png" },
  { name: "Szppost", src: "/logos/Szppost.png" },
  { name: "Teamoji", src: "/logos/Teamoji.png" },
];

export default function CompanyLogosSlider() {
  const logos = [...companies, ...companies];
  return (
    <div className="w-full py-12 bg-black">
      <h2 className="text-3xl md:text-2xl font-bold text-center mb-10 text-white">Trusted by Leading Companies</h2>
      <div className="overflow-hidden">
        <div className="logos-marquee flex gap-24 px-8" style={{ minWidth: '100%' }}>
          {logos.map((company, idx) => (
            <div key={company.name + idx} className="flex items-center justify-center">
              <Image
                src={company.src}
                alt={company.name}
                width={180}
                height={180}
                className="object-contain bg-white rounded shadow"
                style={{ maxHeight: 180, maxWidth: 180 }}
              />
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .logos-marquee {
          animation: marquee 10s linear infinite;
        }
        .overflow-hidden::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
