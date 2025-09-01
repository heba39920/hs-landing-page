import { FaLinkedin, FaSlack, FaXTwitter } from "react-icons/fa6";
import { footerImg, logo } from "../../assets/Images"

  type IconLinkProps = {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
};
const IconLink: React.FC<IconLinkProps> = ({ href, label, children, external }) => (
  <a href={href} aria-label={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
    {children}
  </a>
);
const Footer = () => {

  return (
    <footer className="text-[var(--white)]   border  border-[#1F1F1F]">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 border-b py-20  border-[#1F1F1F] px-5 md:pe-24 md:text-start text-center">
           <div className="col-span-1 md:col-span-2 flex flex-col justify-center items-center">
     <img src={logo} alt="logo" />
    <img src={footerImg} alt="footer image" />
        </div>  
       <div className="col-span-1">
        <h6 className="text-xs text-[#828386]  mb-6 uppercase">Links</h6>
        <ul>
            <li>Features</li>
            <li className="my-4">Pricing</li>
            <li>Docs</li>
            <li className="my-4">Blog</li>
        </ul>
       </div>
       <div className="col-span-1">
         <h6 className="text-xs text-[#828386]  mb-6 uppercase">Solutions</h6>
        <ul>
            <li>Slack Bot</li>
            <li className="my-4">Discord Bot</li>
            <li>Command</li>
            <li className="my-4" >Onsite Chat</li>
        </ul>
       </div>
       <div className="col-span-1">
         <h6 className="text-xs text-[#828386]  mb-6 uppercase">Legal</h6>
        <ul>
            <li>Terms of Service</li>
            <li className="my-4">Privacy Policy</li>
          
        </ul>
       </div>
        </div>
        <div className="flex justify-center md:justify-between flex-wrap md:flex-nowrap gap-5 items-center px-3 text-center md:px-24 mb-43 border-b  border-[#1F1F1F] text-[#828386]">
          <p>Copyright © 2024 Scout. All rights reserved.</p>
                  <nav aria-label="Social links" className="flex justify-center  col-span-1 md:col-span-1">
             <IconLink href="#" label="slack">
            <FaSlack  size={65} className=" border-x  border-[#1F1F1F] py-5 px-4" />
          </IconLink>
          <IconLink href="#" label="Twitter profile" external>
            <FaXTwitter size={65} className=" border-r  border-[#1F1F1F] py-5 px-4" />
          </IconLink>
         
  <IconLink href="#" label="LinkedIn profile" external>
            <FaLinkedin size={65} className=" border-r  border-[#1F1F1F] py-5 px-4" />
          </IconLink>
        </nav>
        </div>
       
    </footer>
  )
}

export default Footer
