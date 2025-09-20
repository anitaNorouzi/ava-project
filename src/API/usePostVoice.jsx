const usePostVoice = () => {
  const handleClick = async () => {
    try {
      const res = await fetch(
        "https://harf.roshan-ai.ir/api/transcribe_files/",
        {
          method: "POST",
          headers: {
            Authorization: "Token a85d08400c622b50b18b61e239b9903645297196",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            media_urls: [
              "https://s-v4.tamasha.com/statics/videos_download/cf/7f/jzgWN_cf7ffa2fbdcc04590d3cd449e5b7e2382be65d6c_n_240.mp4",
            ],
          }),
        }
      );

      const data = await res.json();
      console.log("✅ Transcription Submitted:", data);
    } catch (error) {
      console.error("❌ Error:", error);
    }
  };

  return <button onClick={handleClick}>Transcribe</button>;
};

export default usePostVoice;
