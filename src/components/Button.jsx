const Button = ({ bg, color, borderColor, text }) => {
  return (
    <>
      <button
        className={`${bg} text-${color} border-2 border-${borderColor} rounded-md px-4 py-1 cursor-pointer`}
      >
        {text}
      </button>
    </>
  );
};

export default Button;
