import { CiCircleCheck } from "react-icons/ci";

interface PricingCardProps {
  plan?: string;
  desc?: string;
  btnClassName?: string;
  bgClassName?: string;
  price?: string;
  features: { label: string; note?: string }[];
  btnTitle?: string;
  icon?: React.ReactNode;
  spanBg?: string;
  children?: React.ReactNode;
}

const PricingCard: React.FC<PricingCardProps> = ({
  plan,
  desc,
  btnClassName,
  bgClassName,
  features,
  price,
  btnTitle = "Sign Up",
  icon,
  spanBg,
  children,
}) => {
  return (
    <div
      className={`px-6 py-8 pricingCardBg rounded-2xl ${bgClassName} relative`}
      aria-label={`Pricing plan: ${plan}`}
    >
      {children}
      <span
        className={`pricing-span ${spanBg} uppercase p-1 px-2 rounded-2xl flex items-center text-[13px] font-medium size-fit`}
        aria-label="Plan type"
      >
        {icon}
        {plan}
      </span>

      <h4 className="mt-4 text-4xl font-semibold" aria-label="Price">
        {price}
      </h4>

      <p
        className="mt-2 text-[#828386] max-w-[180px] max-h-[62.4px]"
        aria-label="Plan description"
      >
        {desc}
      </p>

      <button
        className={`btn w-full my-6 ${btnClassName}`}
        aria-label="Sign Up"
      >
        {btnTitle}
      </button>

      <ul className="space-y-3" aria-label="Plan features">
        {features.map((f, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <CiCircleCheck
              size={22}
              className="text-[#828386] mt-1"
              aria-label="Included"
            />
            <span className="flex flex-wrap items-center">
              <span className="mr-1">{f.label}</span>
              {f.note && <span className="text-[#6b7280]">{f.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PricingCard;
