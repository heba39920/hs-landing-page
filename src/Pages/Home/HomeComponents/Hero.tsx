import { FaAngleRight } from "react-icons/fa6";
import { logo } from "../../../assets/Images";

const Hero = () => {
  return (
    <section className="text-white pt-[92px] pb-[96px] flex justify-center flex-col items-center text-center">
      <div className="bg-[#FFFFFF0A] rounded-[40px] flex items-center p-2">
        <img src={logo} alt="logo" className="h-3 mt-0.5" />{" "}
        <span>is currently in beta</span>
      </div>
      <h1 className="md:text-[64px] text-[32px] bg-clip-text  bg-[image:var(--lightGrey)] text-transparent  font-medium pt-[23.14px]">
        AI for teams building
        <br />
        what's next.
      </h1>
      <p className="text-[#FFFFFF80] text-xl pt-[32.58px]">
        Scout gives you the tools to build custom agents and
      </p>
      <p className="text-[#FFFFFF80] text-xl">workflows in record time.</p>
      <button className="flex items-center bg-[#F3F2FF] px-4 py-1 text-[#09090A] mt-10 rounded-[26px]">
        Get Started <FaAngleRight className=" ps-1" />
      </button>
    </section>
  );
};

export default Hero;
