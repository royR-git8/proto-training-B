import useSWR from "swr";
import axios, { type AxiosResponse } from "axios";
import type { Employee } from "./types";

export function useEmployees({ query }: { query?: string }) {
  const url =
    query === undefined
      ? "http://localhost:3000/employees"
      : `http://localhost:3000/employees?q=${query}`;

  const { data, error, isLoading } = useSWR<AxiosResponse<Array<Employee>>>(
    url,
    axios,
  );

  return {
    employees: data?.data,
    error,
    isLoading,
  };
}
export function fetchEmployeesForMapPage() {
  const url = "http://localhost:3000/map";
  const { data, error, isLoading } = useSWR<AxiosResponse<Array<Employee>>>(
    url,
    axios,
  );
  return {
    employees: data?.data,
    error,
    isLoading,
  };
}
type GeocodingResult = {
  latitude: number;
  longitude: number;
};

export function useFetchCities(city: string, country: string) {
  const url: string = `https://api.api-ninjas.com/v1/geocoding?city=${city}&country=${country}`;
  const fetcher = (url: string) => {
    return axios
      .get<GeocodingResult[]>(url, {
        headers: {
          "x-api-key": import.meta.env.VITE_APIKEY,
        },
      })
      .then((res) => res.data);
  };

  const { data, error, isLoading } = useSWR<Array<GeocodingResult>>(
    url,
    fetcher,
  );
  const position: [number, number] | null = data?.[0]
    ? [data[0].latitude, data[0].longitude]
    : null;

  return {
    position: position,
    error,
    isLoading,
  };
}
