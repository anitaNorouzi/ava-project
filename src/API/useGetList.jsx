// export const useGetList = async (url) => {
//   // encodeURIComponent to safely add url to query params
//   const queryUrl = `/api/transcribe_files/?media_urls=${encodeURIComponent(url)}`;

//   const res = await fetch(queryUrl, {
//     headers: {
//       Authorization: "Token a85d08400c622b50b18b61e239b9903645297196",
//       // Usually, Content-Type is not needed for GET, but keep if API requires
//     },
//   });

//   if (!res.ok) {
//     const errorData = await res.json();
//     throw new Error(errorData?.detail || "Submission failed");
//   }

//   return res.json();
// };

import { useQuery } from '@tanstack/react-query';
//import { fetchRequests } from './harf'; // adjust the path if needed
import { fetchRequests } from './fetchRequests'; // adjust path if needed

import axios from 'axios';

const API_URL = 'https://harf.roshan-ai.ir/api/requests/';
const AUTH_TOKEN = 'a85d08400c622b50b18b61e239b9903645297196'; // Replace with environment variable in production

// export const useGetList = async () => {
//   const response = await axios.get(API_URL, {
//     headers: {
//       Authorization: `Token ${AUTH_TOKEN}`
//     }
//   });
//   return response.data;
// };
export const useGetList = () => {
  return useQuery({
    queryKey: ["requests"],
    queryFn: fetchRequests,
  });
};