import { CiCircleCheck } from "react-icons/ci";
import { FaPlus } from "react-icons/fa6";

const Support = () => {
  const features = [
    { label: "Shared Slack Channel" },
    { label: "Dedicated Support Engineer" },
    { label: "Prompt Engineering Guidance" },
    { label: "Context Sourcing Guidance" },
  ];
  return (
    <section className=" mt-5 text-start rounded-2xl">
      <div className="grid grid-cols-1 md:grid-cols-3 ">
        <div className="support-bg p-[14px]  col-span-1 md:col-span-2 ">
          <div className="p-5 border-2  border-[#25252733]">
  <h2 className="text-[28px] pt-10 text-[var(--white)]">
            Dedicated Support
          </h2>
          <p className="text-[#828386]  pt-3 pb-5 max-w-sm">
            We are here to help get you started with a dedicated support
            engineer who can assist with scoping your first models and getting
            them deployed.
          </p>
          <h6 className="uppercase text-[13px] pb-5">What’s included</h6>
          <ul
            className="space-y-3 grid grid-cols-1 md:grid-cols-2 gap-2"
            aria-label="Plan features"
          >
            {features.map((f, idx) => (
              <li key={idx} className="flex items-start gap-3 col-span-1">
                <CiCircleCheck
                  size={22}
                  className="text-[#828386] mt-1"
                  aria-label="Included"
                />
                <span className="flex flex-wrap items-center">
                  <span className="mr-1">{f.label}</span>
                </span>
              </li>
            ))}
          </ul>
          </div>
        
        </div>
        <div className="supportBg2 p-3 col-span-1">
         <div className=" border-2 border-[#25252733] p-8 flex flex-col justify-center items-center">
            <span
            className={`pricing-span pricing-span3 uppercase p-1 px-2 rounded-2xl flex items-center text-[13px] font-medium size-fit mb-3`}
            aria-label="Plan type"
          >
            <FaPlus
              className="me-1 p-0.5 shield-icon rounded-full"
              aria-hidden="true"
            />
            ADD ON
          </span>
          <h4 className="mt-4 text-4xl font-semibold mb-1.5" aria-label="Price">
            $750
          </h4>
          <h6 className="mb-6">monthly</h6>
          <button className="btn btn2 w-[100%] mb-3">Request Access</button>
          <p className="text-xs">No long term contract obligation.</p>
         </div>
        
        </div>
      </div>
    </section>
  );
};

export default Support;
