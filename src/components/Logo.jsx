import { BoltIcon } from 'lucide-react';

const Logo = ({ bgColor,textColor }) => {
  return (
    <div className="flex gap-2 items-center">
      <div
        className={`size-8 ${bgColor} flex justify-center items-center ${textColor} rounded-full`}
      >
        <BoltIcon className="size-5" />
      </div>
      <p className="font-bold">Untitled UI</p>
    </div>
  );
};

export default Logo