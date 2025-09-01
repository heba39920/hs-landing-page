import { Outlet } from "react-router-dom";
import NavBar from "../NavBar/NavBar";
import Footer from "../Footer/Footer";

const MasterLayout = () => {
  return (
    <section className="content z-50 lg:px-[7.5rem]">
      {/* Left divider */}
      <div
        aria-hidden="true"
        className="absolute left-[7.5rem] top-0 bottom-0 w-px bg-[image:var(--border2)] hidden lg:block"
      />
      {/* Right divider */}
      <div
        aria-hidden="true"
        className="absolute right-[7.5rem] top-0 bottom-0 w-px bg-[image:var(--border)] hidden lg:block"
      />
      {/* bottom  divider */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 top-[80px] right-0 left-0 h-px bg-[#FFFFFF0F]"
      />
      <div className="lg:px-[7.5rem] px-8 relative z-50">
        {" "}
        {/* Inner content wrapper inside the section */}
        {/* Left divider (inner) */}
        <div
          aria-hidden="true"
          className="absolute left-[7.5rem] top-0 bottom-0 w-px bg-[image:var(--border)] hidden lg:block"
        />
        {/* Right divider (inner) */}
        <div
          aria-hidden="true"
          className="absolute right-[7.5rem] top-0 bottom-0 w-px bg-[image:var(--border2)] hidden lg:block"
        />
        <div className="background" />
        <NavBar />
        <Outlet />
        <Footer/>
      </div>
    </section>
  );
};

export default MasterLayout;
