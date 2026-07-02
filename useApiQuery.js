import { useQuery } from "@tanstack/react-query";

export function useApiQuery(key, fetchFn, options = {}) {
  return useQuery({
    queryKey: key,
    queryFn: fetchFn,
    ...options,
  });
}