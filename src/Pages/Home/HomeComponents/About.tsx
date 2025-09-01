import { useState } from "react";
import { icon1, icon2, icon3, icon4, icon5, icon6, person } from "../../../assets/Images";

type IconCardProps = {
  src: string;
  alt: string;
  onClick?: () => void;
  isActive?: boolean;
};

const IconCard: React.FC<IconCardProps> = ({ src, alt, onClick, isActive }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={alt}
    className={`w-full border border-[#FFFFFF0F] py-[50px] flex justify-center items-center
      ${isActive ? "ring-2 ring-[var(--primary)]" : ""} 
      hover:brightness-110 focus:outline-none`}
  >
    <img src={src} alt={alt}  />
  </button>
);

const About: React.FC = () => {
  const icons = [
    { src: icon1, alt: "Icon describing feature A" },
    { src: icon2, alt: "Icon describing feature B" },
    { src: icon3, alt: "Icon describing feature C" },
    { src: icon4, alt: "Icon describing feature D" },
    { src: icon5, alt: "Icon describing feature E" },
    { src: icon6, alt: "Icon describing feature F" },
  ];

  const quotes = [
    'Scout is an indispensable tool for our Engineering, DS and Sales teams to engage with our customers. We rely on Scout daily, making it an integral part of our operations.',
    'Feature B has transformed how we collaborate across departments and shorten cycle times.',
    'With Feature C, our analytics and insights drive faster product decisions.',
    'Dramatically improved customer engagement and support responsiveness.',
    'Easily scalable and reliable for our growing team.',
    'A different quote for the sixth icon to complete the loop.',
  ];

  // Selected index controls the quote
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const currentQuote = quotes[selectedIndex] ?? quotes[0];

  return (
    <section className="bg-[#0b0b0f] border border-[#FFFFFF0F]">
      <div className="text-center text-4xl font-medium text-white grid grid-cols-1 md:grid-cols-7 items-start  p-6 md:p-0">
        {/* Left: 3 IconCards */}
        <div className="col-span-1 ">
          {icons.slice(0, 3).map((ico, idx) => (
            <IconCard
              key={idx}
              src={ico.src}
              alt={ico.alt}
              onClick={() => setSelectedIndex(idx)}
              isActive={selectedIndex === idx}
            />
          ))}
        </div>

        {/* Center Quote + Author Layout (image + name) */}
        <div className="col-span-1 md:col-span-5 flex flex-col items-center justify-center px-6 mt-5 md:mt-12">
          <p className="leading-relaxed md:text-[32px] text-xl font-medium max-w-2xl">
            {currentQuote}
          </p>
          <div className="mt-6 flex flex-col items-center">
            {/* Avatar placeholder; replace with real avatar if available */}
            <img
              src={person}
              alt="Author avatar"
              className="w-10 h-10 rounded-full"
            />
            <span className="pt-2 text-lg">Vijaye Raji</span>
            <span className="pt-2 text-xs text-[#bdbdbd]">CEO of Statsig</span>
          </div>
        </div>

        {/* Right: 3 IconCards (indices 3,4,5) */}
        <div className="col-span-1">
          {icons.slice(3, 6).map((ico, idx) => (
            <IconCard
              key={idx}
              src={ico.src}
              alt={ico.alt}
              onClick={() => setSelectedIndex(3 + idx)}
              isActive={selectedIndex === 3 + idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;