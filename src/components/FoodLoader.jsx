import { CircleLoader } from "react-spinners";
const FoodLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#232047] to-[#151329]">
      <CircleLoader color="#FFA726" size={80} />
    </div>
  );
};

export default FoodLoader;
