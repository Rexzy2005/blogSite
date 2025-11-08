import Button from "./Button";
import Logo from "./Logo";

const NavBar = () => {
  const navLinks = ["Home", "Products", "Blog", "Pricing", "About us"];
  return (
    <nav className="flex items-center justify-between mb-5">
      <Logo bgColor="bg-black" textColor="text-white" />
      <ul className="flex gap-2">
        {navLinks.map((link, index) => (
          <li className="text-center px-5 text-[1rem] font-medium" key={index}>
            <a href="#">{link}</a>
          </li>
        ))}
      </ul>
      <div className="flex justify-center items-center">
        <Button
          bg="bg-transparent"
          color="black"
          borderColor="transparent"
          text="Log in"
        />
        <Button bg="bg-black" color="white" text="Sign Up" />
      </div>
    </nav>
  );
};

export default NavBar;
