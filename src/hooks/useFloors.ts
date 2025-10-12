import {addFloor, getAllFloors, getFloor, removeFloor, updateFloor} from "../services/api/floorServices.ts";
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
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['floors']}),
        })

    return {
        isPending,
        isError,
        addNewFloor: mutate,
    }
}

export function useRemoveFloor() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (id: string) => removeFloor(id),
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['floors']}),
        })

    return {
        isPending,
        isError,
        removeFloor: mutate,
    }
}

export function useUpdateFloor() {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError } = useMutation({
        mutationFn: ({ id, data }: { id: string, data: NewFloorDto }) =>
            updateFloor(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["floors"] }); // refresh floors list
        },
    });

    return {
        isPending,
        isError,
        updateFloor: mutate,
    };
}