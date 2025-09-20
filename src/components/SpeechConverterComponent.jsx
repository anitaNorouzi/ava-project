import { useState } from "react";
import { VoiceToText } from "./VoiceToText";
import { TbTriangleInvertedFilled } from "react-icons/tb";
import { TbTriangleFilled } from "react-icons/tb";
export const SpeechConverterComponent = () => {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  return (
    <section className="h-screen">
      <div className=" justify-self-center-safe text-center mt-4 mb-8">
        <h1 className="text-mainDarkGreen font-extrabold text-2xl  justify-self-center-safe ">
          تبدیل گفتار به متن
        </h1>
        <p className="text-[#969696]  text-base">
          آوا با استفاده از هزاران ساعت گفتار با صدای افراد مختلف،
          <br /> زبان فارسی را یاد گرفته است و می‌تواند متن صحبت‌ها را بنویسد.
        </p>
      </div>
      <div className="relative">
        <VoiceToText></VoiceToText>
        {/* language button */}
        <section className="absolute left-1/4  mt-4">
          <div className="relative mx-auto w-fit">
            <button
              onClick={() => setIsLanguageOpen((prev) => !prev)}
              className={`w-[6rem] h-9 border border-mainDarkGreen text-mainDarkGreen cursor-pointer flex justify-center items-center
              ${
                isLanguageOpen
                  ? "rounded-t-3xl rounded-b-none border-b-0"
                  : "rounded-4xl"
              }
             `}
            >
              <section className="flex gap-1 items-center">
                <span className="text-sm">فارسی</span>
                <span className="pt-1">
                  {isLanguageOpen ? (
                    <TbTriangleFilled className="text-[8px]" />
                  ) : (
                    <TbTriangleInvertedFilled className="text-[8px]" />
                  )}
                </span>
              </section>
            </button>
            {/* Dropdown */}
            {isLanguageOpen && (
              <div className="absolute w-24 top-full bg-white border border-[#00BA9F] border-t-0 rounded-t-none rounded-3xl z-50">
                <div className="w-[70%] border-t border-[#00BA9F] justify-self-center"></div>
                <div className="px-4 py-1 cursor-pointer text-[#00BA9F] text-sm justify-self-center">
                  انگلیسی
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </section>
  );
};
