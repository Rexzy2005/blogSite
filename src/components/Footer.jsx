import { Copyright } from "lucide-react";
import { footerLinks } from "../utils/data.js";
import Button from "./Button.jsx";
import Logo from "./Logo.jsx";

const Footer = () => {
  return (
    <footer className="bg-black text-white rounded-[15px] px-12 py-10">
      <h2 className="text-center text-3xl">
        Let's get started on something great
      </h2>
      <p className="text-center">
        Join over 4,000+ startups already growing with Untitled
      </p>
      <div className="flex justify-center gap-2 mb-6 mt-6">
        <Button bg="bg-transparent" text="chat to us" borderColor="gray-700" />
        <Button bg="bg-gray-900" text="Get started" borderColor="gray-700" />
      </div>

      <div className="flex gap-2 justify-between">
        {footerLinks.map((section, index) => (
          <div key={index}>
            <h3 className="text-[1rem] font-semibold mb-2">{section.title}</h3>
            <ul>
              {section.links.map((link, i) => (
                <li
                  className="text-[.9rem] cursor-pointer hover:text-gray-400"
                  key={i}
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-between">
        <Logo bgColor="bg-white" textColor="text-black" />

        <p className="flex items-center text-[.9rem]">
          <Copyright className="size-[.9rem] mr-1" />
          {new Date().getFullYear()} Untitled UI. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
