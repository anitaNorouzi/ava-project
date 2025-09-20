import React, { useState } from "react";
import { IoIosLink } from "react-icons/io";
import { FiUploadCloud } from "react-icons/fi";
import { HiOutlineMicrophone } from "react-icons/hi2";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { postTranscription } from "../API/postTrascription";
import { TfiReload } from "react-icons/tfi";
import { BiCopy } from "react-icons/bi";
import { FiDownload } from "react-icons/fi";
import { AiOutlineAlignRight } from "react-icons/ai";
import { BsClock } from "react-icons/bs";

export const VoiceToText = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [transcriptionData, setTranscriptionData] = useState(null);
  const [contentType, setcontentType] = useState(true);

  const tabsData = [
    {
      label: "ضبط صدا",
      index: 0,
      icon: HiOutlineMicrophone,
      bgClass: "bg-mainDarkGreen",
      borderClass: "border-mainDarkGreen",
      explanation:
        "برای شروع به صحبت، دکمه را فشار دهید\nمتن پیاده شده آن، در اینجا ظاهر شود",
    },
    {
      label: "بارگذاری فایل",
      index: 1,
      icon: FiUploadCloud,
      bgClass: "bg-mainBlue",
      borderClass: "border-mainBlue",
      explanation:
        "برای بارگذاری فایل گفتاری (صوتی/تصویری)، دکمه را فشار دهید\n متن پیاده شده آن، در اینجا ظاهر می شود",
    },
    {
      label: "لینک",
      index: 2,
      icon: IoIosLink,
      bgClass: "bg-mainPink",
      borderClass: "border-mainPink",
      explanation:
        "نشانی اینترنتی فایل حاوی گفتار (صوتی/تصویری) را وارد\n و دکمه را فشار دهید",
    },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const mutation = useMutation({
    mutationKey: ["postTranscription"],
    mutationFn: (data) => postTranscription(data.url),

    onSuccess: (data) => {
      console.log("Success:", data);
      setTranscriptionData(data[0]);
    },
    onError: (error) => {
      console.error("Error:", error.message);
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  const timeTrim = (time) => {
    time.startsWith("0") ? (time = time.slice(2)) : (time = time.slice(0));
    time.indexOf(".") + 1 == time.length
      ? (time = time.slice(0))
      : (time = time.slice(0, -4));
    return time;
  };

  return (
    <>
      {/* <p>
        <strong>Media URL:</strong>{" "}
        <a
          href={transcriptionData.media_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          {transcriptionData.media_url}
        </a>
      </p>
      <p>
        <strong>Duration:</strong> {timeTrim(transcriptionData.duration)}
      </p> */}

      <section className="w-[50%] min-w-[27rem] overflow-auto  justify-self-center">
        <div className="flex ">
          {tabsData.map((tab, indx) => (
            <button
              key={indx}
              onClick={() => setActiveTabIndex(indx)}
              className={`flex items-center gap-2 px-6 h-10 rounded-t-xl text-gray-400 transition-all ${
                indx === activeTabIndex ? `${tab.bgClass} text-white` : ""
              }`}
            >
              <tab.icon className="text-lg" />
              {tab.label}
            </button>
          ))}
        </div>
        <div
          className={`w-[100%] h-[48vh] ${tabsData[activeTabIndex].borderClass} border rounded-3xl rounded-tr-none grid place-items-center `}
        >
          <section className="grid text-center gap-2">
            {activeTabIndex === 2 ? (
              <>
                {!transcriptionData && (
                  <>
                    <div
                      className={`w-[21rem] py-2 px-3 border ${tabsData[activeTabIndex].borderClass} rounded-3xl justify-self-center flex gap-2`}
                      dir="ltr"
                    >
                      <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="flex w-full"
                      >
                        <input
                          type="url"
                          {...register("url", { required: true })}
                          className="flex-1 text-left text-sm bg-transparent outline-none placeholder-gray-400"
                          placeholder="example.com/sample.mp3"
                        />
                      </form>

                      <div
                        className={`w-8 h-8 ${tabsData[activeTabIndex].bgClass} rounded-full text-white text-xl flex items-center justify-center`}
                      >
                        {React.createElement(tabsData[activeTabIndex].icon)}
                      </div>
                    </div>
                    <p className="text-base text-zinc-500 whitespace-pre-line ">
                      {tabsData[activeTabIndex].explanation}
                    </p>
                  </>
                )}

                {transcriptionData && (
                  <>
                    <div className="flex gap-36 mt-4">
                      <section className="flex gap-8">
                        <button
                          className="flex gap-1 items-center justify-center text-sm cursor-pointer"
                          onClick={() => setcontentType(true)}
                        >
                          {" "}
                          <span className="self-center ">
                            <AiOutlineAlignRight />
                          </span>{" "}
                          <span>متن ساده</span>
                        </button>
                        <button
                          className="flex gap-1 items-center justify-center text-sm cursor-pointer"
                          onClick={() => setcontentType(false)}
                        >
                          <span>
                            {" "}
                            <BsClock />{" "}
                          </span>{" "}
                          <span>متن زمان‌بندی شده</span>
                        </button>
                      </section>

                      <section className="flex gap-3">
                        <FiDownload className=" flex self-center text-[#8F8F8F] text-lg cursor-pointer" />
                        <BiCopy className="flex self-center transform scale-x-[-1] text-[#8F8F8F] text-lg cursor-pointer" />
                        <button className="bg-mainPink text-white rounded-3xl flex py-2 px-4 cursor-pointer"
                        onClick={()=> setTranscriptionData(null)}
                        >
                          {" "}
                          <span className="self-center ml-2">
                            <TfiReload />
                          </span>{" "}
                          شروع دوباره
                        </button>
                      </section>
                    </div>
                    <hr className="w-full border-t border-gray-300 my-3" />
                    <div className="relative  max-h-[calc(48vh-8rem)] overflow-y-auto custom-scrollbar rounded-xl text-left">
                      <div className="px-4 pb-2 w-full">
                        {contentType ? (
                          <p className="text-right text-sm leading-relaxed space-y-2 px-2">
                            {transcriptionData.segments?.map((segment) => (
                              <span> {segment.text},</span>
                            ))}
                          </p>
                        ) : (
                          <ul className="space-y-2">
                            {transcriptionData.segments?.map((segment, idx) => (
                              <li
                                key={idx}
                                className={`grid grid-cols-[1fr_1fr_8fr] items-center text-sm px-2 py-2 rounded-3xl ${
                                  idx % 2 === 0 ? "bg-gray-100" : ""
                                }`}
                              >
                                <p>{timeTrim(segment.start)}</p>
                                <p>{timeTrim(segment.end)}</p>
                                <p className="text-right mr-4">
                                  {segment.text}
                                </p>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </>
            ) : (
              <button
                className={`w-14 h-14 ${tabsData[activeTabIndex].bgClass} rounded-full  cursor-pointer justify-self-center text-2xl text-white flex items-center justify-center`}
              >
                {React.createElement(tabsData[activeTabIndex].icon)}
              </button>
            )}
          </section>
        </div>
      </section>
    </>
  );
};
