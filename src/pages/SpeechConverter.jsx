import { useState } from "react";
import { useLocation, useNavigate, Outlet } from "react-router-dom";
import { MdPersonOutline } from "react-icons/md";
import { TbTriangleInvertedFilled, TbTriangleFilled } from "react-icons/tb";
import alefbaGroup from "../assets/images/Alefba Group.png";
import avaIcon from "../assets/images/Icon.png";
import speechIcon from "../assets/images/speech icon.png";
import archive from "../assets/images/archive Icon.png";

const SpeechConverter = () => {
  const [isUserStatusOpen, setIsUserStatusOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isSpeechConverter = location.pathname === "/";

  return (
    <main className="grid grid-cols-[1fr_8fr] h-screen">
      {/* Sidebar */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mainDarkGreen to-mainLightGreen rounded-tl-lg rounded-bl-lg">
        <div className="flex gap-3 justify-self-center mt-10 z-20">
          <img src={avaIcon} alt="ava icon" />
          <h1 className="text-white text-2xl">آوا</h1>
        </div>
        <img src={alefbaGroup} alt="Alefba" className="relative scale-130 pr-5 z-10" />
        <section className="absolute right-0 top-48 z-50">
          <button
            onClick={() => navigate("/")}
            className={`relative z-50  mr-2  pl-3 py-2 rounded-xl
              ${isSpeechConverter ? "bg-[#02816E]" : ""}
            `}
          >
            <span className="flex text-white">
              <img src={speechIcon} alt="speech" className="pr-4 pl-3" />
              تبدیل گفتار
            </span>
          </button>
          <button
            onClick={() => navigate("/archive")}
            className={`mt-6 mr-2 pl-10 py-2 rounded-xl relative z-50
              ${isSpeechConverter ? "" : "bg-[#02816E]"}
            `}
          >
            <span className="flex text-white">
              <img src={archive} alt="archive" className="pr-4 pl-4" />
              آرشیو{" "}
            </span>
          </button>
        </section>
      </section>

      {/* Main Content */}
      <section className="flex flex-col h-screen">
        {/* user status button */}
        <div className="relative self-end mt-9 ml-8">
          <button
            onClick={() => setIsUserStatusOpen((prev) => !prev)}
            className={`w-fit h-9 text-base border border-mainDarkGreen text-mainDarkGreen px-5 cursor-pointer flex items-center gap-2
              ${isUserStatusOpen ? "rounded-t-3xl rounded-b-none border-b-0" : "rounded-4xl"}
            `}
          >
            <span className="text-xl">
              <MdPersonOutline />
            </span>
            <span className="text-sm ">مهمان</span>
            <span className="pt-1">
              {isUserStatusOpen ? (
                <TbTriangleFilled className="text-[6px]" />
              ) : (
                <TbTriangleInvertedFilled className="text-[6px]" />
              )}
            </span>
          </button>

          {/* Dropdown */}
          {isUserStatusOpen && (
            <div className="absolute left-0 top-full w-full bg-white border border-mainDarkGreen border-t-0 rounded-t-none rounded-3xl z-50">
              <div className="w-[70%] border-t border-mainDarkGreen justify-self-center"></div>
              <div className="px-4 py-1 cursor-pointer text-mainDarkGreen justify-self-center">
                خروج
              </div>
            </div>
          )}
        </div>

        {/* Routed Page Content */}
        <Outlet />
      </section>
    </main>
  );
};

export default SpeechConverter;
