import { useApiQuery } from "./useApiQuery";
import { workforceService } from "../services/workforceService";

export function useEmployees({ page, limit, search, department, status }) {
  return useApiQuery(
    ["employees", { page, limit, search, department, status }],
    () => workforceService.getEmployees({ page, limit, search, department, status }),
    { keepPreviousData: true }
  );
}