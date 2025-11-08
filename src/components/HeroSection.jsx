import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <header
      className={`relative bg-[url('/src/assets/bg1.jpg')] bg-cover bg-center w-full h-screen rounded-[15px] overflow-hidden`}
    >
      <div className="absolute w-full h-screen inset-0 bg-linear-to-r from-black/30 to-black"></div>
      <ArrowRight className="size-10 absolute top-[65%] right-10 text-white cursor-pointer" />

      <div className="absolute bottom-0 left-0 text-white z-50 px-10 py-10">
        <p className="text-[20px] mt-4 font-light">Featured</p>
        <h1 className="text-4xl">
          Breaking Into Product Design: <br /> Advice from Untitled Founder,
          Frankie
        </h1>
        <p className="mt-5 text-gray-200 text-[1rem]">
          Let's get one thing out of the way: you don't need a fancy Bachelor's
          Degree to get into <br /> Product Design. We sat down with Frankie
          Sullivan to talk about gate keeping in <br /> product design and how
          anyone can get into this growing industry.
        </p>
      </div>
    </header>
  );
};

export default HeroSection;
