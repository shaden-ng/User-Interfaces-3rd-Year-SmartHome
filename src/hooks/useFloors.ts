import {addFloor, getAllFloors, getFloor} from "../services/api/floorServices.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {Floor, NewFloorDto} from "../model/floor.ts";

export function useAllFloors() {
    const {data: floors, isLoading, error} = useQuery<Floor[]>({
        queryKey: ["floors"],
        queryFn: getAllFloors
    })

    return {
        floors: floors,
        isLoading,
        error
    };
}

export function useFloor(id: string) {
    const {data: floor, isLoading, error} = useQuery({
        queryKey: ["floors", id],
        queryFn: () => getFloor(id)
    })

    return {
        floor: floor,
        isLoading,
        error
    };
}

export function useAddFloor() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newFloor: NewFloorDto) => {
                return addFloor(newFloor)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['piggyBank']}),
        })

    return {
        isPending,
        isError,
        addNewFloor: mutate,
    }
}