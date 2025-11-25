// src/api/guests.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getGuests, createGuest, deleteGuest } from "./fakeApi";

export function useGuests() {
  return useQuery({
    queryKey: ["guests"],
    queryFn: getGuests,
  });
}

export function useCreateGuest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createGuest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["guests"] });
    },
  });
}

export function useDeleteGuest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteGuest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["guests"] });
    },
  });
}
