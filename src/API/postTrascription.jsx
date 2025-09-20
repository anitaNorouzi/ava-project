import { useMutation, useQueryClient } from '@tanstack/react-query';
// import axios from 'axios';
// import toast from 'react-hot-toast';

export const postTranscription = async (url) => {
  const res = await fetch("/api/transcribe_files/", {
    method: "POST",
    headers: {
      Authorization: "Token a85d08400c622b50b18b61e239b9903645297196",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      media_urls: [url],
    }),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData?.detail || "Submission failed");
  }

  return res.json();
};

