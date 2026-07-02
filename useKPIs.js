import { useApiQuery } from "./useApiQuery";
import { workforceService } from "../services/workforceService";

export function useKPIs() {
  return useApiQuery(["kpis"], workforceService.getKPIs, {
    staleTime: 1000 * 60 * 2,
  });
}