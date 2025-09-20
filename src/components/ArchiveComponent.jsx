import React, { useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { HiOutlineMicrophone } from "react-icons/hi2";
import { IoLinkOutline } from "react-icons/io5";
import { BiCopy } from "react-icons/bi";
import { AiOutlineFileWord } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FiDownload } from "react-icons/fi";
import Pagination from "./Pagination";
import { useGetList } from "../API/useGetList";

export const ArchiveComponent = () => {
  const voiceFiles = [
    {
      id: 0,
      icon: IoLinkOutline,
      bgClass: "bg-mainPink",
      borderClass: "border-mainPink",
      name: "https://irsv.umusics.com/Downloads/Musics/Sirvan%20K...",
      date: "1400-08-21",
      format: ".mp3",
      duration: "4:29",
      size: "2mb",
    },
    {
      id: 1,
      icon: FiUploadCloud,
      bgClass: "bg-mainBlue",
      borderClass: "border-mainBlue",
      name: "khaterate To",
      date: "1400-08-21",
      format: ".mp3",
      duration: "3:29",
      size: "2mb",
    },
    {
      id: 2,
      icon: FiUploadCloud,
      bgClass: "bg-mainBlue",
      borderClass: "border-mainBlue",
      name: "https://irsv.umusics.com/Downloads/Musics/Sirvan%20K...",
      date: "1400-08-21",
      format: ".mp3",
      duration: "9:29",
      size: "2mb",
    },
    {
      id: 3,
      icon: HiOutlineMicrophone,
      bgClass: "bg-mainDarkGreen",
      borderClass: "border-mainDarkGreen",
      name: "پادکست رادیو راه - فصل دوم -قسمت ششم- راه سروش",
      date: "1400-08-21",
      format: ".mp3",
      duration: "5:29",
      size: "2mb",
    },
    {
      id: 4,
      icon: IoLinkOutline,
      bgClass: "bg-mainPink",
      borderClass: "border-mainPink",
      name: "https://irsv.umusics.com/Downloads/Musics/Sirvan%20K...",
      date: "1400-08-21",
      format: ".mp3",
      duration: "4:29",
      size: "2mb",
    },
    {
      id: 5,
      icon: FiUploadCloud,
      bgClass: "bg-mainBlue",
      borderClass: "border-mainBlue",
      name: "https://irsv.umusics.com/Downloads/Musics/Sirvan%20K...",
      date: "1400-08-21",
      format: ".mp3",
      duration: "3:29",
      size: "2mb",
    },
    {
      id: 6,
      icon: FiUploadCloud,
      bgClass: "bg-mainBlue",
      borderClass: "border-mainBlue",
      name: "https://irsv.umusics.com/Downloads/Musics/Sirvan%20K...",
      date: "1400-08-21",
      format: ".mp3",
      duration: "9:29",
      size: "2mb",
    },
    {
      id: 7,
      icon: HiOutlineMicrophone,
      bgClass: "bg-mainDarkGreen",
      borderClass: "border-mainDarkGreen",
      name: "پادکست رادیو راه - فصل دوم -قسمت ششم- راه سروش",
      date: "1400-08-21",
      format: ".mp3",
      duration: "5:29",
      size: "2mb",
    },
  ];
  const [audioListData, setAudioListData] = useState(null);

  const [openItemId, setOpenItemId] = useState(null);
  const toggleItem = (id) => {
    console.log("Clicked item ID:", id);
    setOpenItemId(openItemId === id ? null : id);
  };

  // function RequestList() {
  //   const { data, isLoading, isError, error } = useQuery({
  //     queryKey: ["requests"],
  //     queryFn: useGetList,
  //   });

  //   if (isLoading) return <p>Loading...</p>;
  //   if (isError) return <p>Error: {error.message}</p>;
  // }

  const { data, isLoading, isError, error } = useGetList();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    
    <section className="w-[84%] h-[80%] self-center grid grid-rows-12">
      <h1 className="text-mainDarkGreen text-xl pb-9">آرشیو من</h1>
      <ul>
      {data?.map((req, index) => (
        <li key={index}>{JSON.stringify(req)}</li>
      ))}
    </ul>

      <div className="grid grid-rows-2 grid-cols-[1fr_10fr_2fr_2fr_2fr_3fr]  gap-5 text-sm font-medium">
        <span></span>
        <p className="mr-10">نام فایل</p>
        <p className="justify-self-center">تاریخ بارگذاری</p>
        <p className="justify-self-center">نوع فایل</p>
        <p className="justify-self-center">مدت زمان</p>
        <span></span>
      </div>

      {voiceFiles.map((voiceFile) => (
        <div key={voiceFile.id} className="w-full">
          {/* MAIN ITEM */}
          <div
            className={`grid grid-cols-[1fr_10fr_2fr_2fr_2fr_3fr] gap-5 place-items-center rounded-2xl cursor-pointer`}
            onClick={() => toggleItem(voiceFile.id)}
          >
            <div
              className={`w-7 h-7 ${voiceFile.bgClass} rounded-full text-white flex items-center justify-center`}
            >
              {React.createElement(voiceFile.icon)}
            </div>
            <p
              className={`text-xs ${
                voiceFile.bgClass === "bg-mainPink" ? "text-blue-400" : ""
              }`}
            >
              {voiceFile.name}
            </p>
            <p className="text-xs">{voiceFile.date}</p>
            <p className="text-xs">{voiceFile.format}</p>
            <p className="text-xs">{voiceFile.duration}</p>
            <div className="flex">
              <FiDownload className="mx-[0.5rem] text-[#8F8F8F]" />
              <AiOutlineFileWord className="mx-[0.5rem] text-[#8F8F8F]" />
              <BiCopy className="transform scale-x-[-1] mx-[0.5rem] text-[#8F8F8F]" />
              <RiDeleteBin6Line className="mx-[0.5rem] text-[#8F8F8F]" />
            </div>
            {/* EXPANDABLE DIV */}
            {/* <div
              className={`relative h-96 w-full transition-all duration-500 ease-in-out overflow-hidden bg-gray-800 rounded-xl mt-1 px-4 ${
                openItemId === voiceFile.id ? "max-h-40 py-4" : "max-h-0 py-0"
              }`}
            >
              <p className="text-sm text-gray-800 leading-relaxed">
                {voiceFile.transcript}
              </p>
            </div> */}
            {/* EXPANDABLE DIV */}
            {/* <div
              className={`relative h-96 w-full z-50 transition-all duration-500 ease-in-out overflow-hidden bg-gray-800 rounded-xl mt-1 px-4 ${
                openItemId === voiceFile.id ? "max-h-40 py-4" : "max-h-0 py-0"
              }`}
            >
              <p className="text-sm text-gray-800 leading-relaxed">
                {voiceFile.transcript}
              </p>
            </div> */}
          </div>
        </div>
      ))}

      <span></span>
      <section className="justify-self-center">
        <Pagination maxPageNumber={20} />
      </section>
    </section>
  );
};
