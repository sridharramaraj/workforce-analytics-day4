import { useApiQuery } from "./useApiQuery";
import { workforceService } from "../services/workforceService";

export function useDepartments() {
  return useApiQuery(
    ["departments"],
    workforceService.getDepartments,
    { staleTime: 1000 * 60 * 15 }
  );
}