import { AdvocatesListSchema } from "@/schemas/advocate";
import { useQuery } from "@tanstack/react-query";

export function useGetAdvocates() {
  return useQuery({
    queryKey: ["advocates"],
    queryFn: async () => {
      const response = await fetch("/api/advocates");
      if (!response.ok) {
        throw new Error("Failed to fetch advocates");
      }
      const data = await response.json();
      const parsedData = AdvocatesListSchema.parse(data);
      return parsedData.data;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}
