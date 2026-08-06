import { useQuery } from "@tanstack/react-query";
import { getWeeklyReport } from "../services/reportService";

export function useReports() {

  return useQuery({

    queryKey: ["reports"],

    queryFn: getWeeklyReport,

  });

}