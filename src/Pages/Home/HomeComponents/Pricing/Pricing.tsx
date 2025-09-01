import { FaBuilding, FaHeart } from "react-icons/fa6";
import PricingCard from "./PricingCard";
import { BsStars } from "react-icons/bs";
import Support from "./Support";

const Pricing = () => {
  const features1 = [
    { label: "100 Interactions", note: "(GPT-3.5 Only)" },
    { label: "Deploy 1 App" },
    { label: "Connect 1 Collection" },
    { label: "10GB of Storage" },
    { label: "Community Support", note: "(Discord)" },
  ];
  const features2 = [
    { label: "Unlimited Interactions" },
    { label: "$0.09 per Interaction" },
    { label: "Deploy 10 Apps" },
    { label: "Connect 10 Collections" },
    { label: "1TB of Storage" },
    { label: "Community & Email Support" },
  ];
  const features3 = [
    { label: "Unlimited Interactions" },
    { label: "Custom Interaction Pricing" },
    { label: "Unlimited Apps" },
    { label: "Unlimited Collections" },
    { label: "Unlimited Storage" },
    { label: "Dedicated Support" },
  ];
  return (
    <section className={`text-center text-[var(--white)] py-30 bgPricing border-b border-[#25252733]`}>
      <h2 className="text-4xl ">A plan for every need.</h2>
      
      <p className="text-[#828386] text-xl pt-4 pb-14">
        Whether you are just starting or require massive scale, we have a
        solution.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 text-start gap-5">
        <PricingCard
          features={features1}
          plan="hobby"
          desc="Great for personal use or a first step to explore the Scout platform."
          bgClassName="pricingCardBg1"
          price="$0"
          icon={
            <FaHeart
              className="me-1 p-0.5 heart-icon rounded-full"
              aria-hidden="true"
            />
          }
          spanBg="pricing-span1"
        />
        <PricingCard    features={features2}
          plan="pro"
          desc="Perfect for building and scaling models with limited context."
          bgClassName="pricingCardBg2 relative"
          btnClassName="btn2"
          price="50$"
          icon={
            <BsStars
              className="me-1 p-0.5 stars-icon rounded-full"
              aria-hidden="true"
            />
          }
          spanBg="pricing-span2"
          >
          <div className="popular-span ">
          Most Popular
          </div>
     </PricingCard>   
        <PricingCard
          features={features3}
          plan="enterprise"
          desc="For large scale models with large and ever-changing context."
          bgClassName="pricingCardBg3"
          price="Custom"
          btnTitle="Request Access"
          icon={
            <FaBuilding
              className="me-1 p-0.5 shield-icon rounded-full"
              aria-hidden="true"
            />
          }
          spanBg="pricing-span3"
        />
        
      </div>
      <Support/>
    </section>
  );
};

export default Pricing;
