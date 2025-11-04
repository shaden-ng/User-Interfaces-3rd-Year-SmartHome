import {useMutation, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";
import type {DomoticaControl, NewDomoticaDto} from "../model/baseControl.ts";
import {
    addDomotica,
    getDomotica, getDomoticaByRoomIdAndPosition, getDomoticasByRoomsId,
    removeDomotica,
    updateDomotica
} from "../services/api/domoticaServices.ts";


export function useGetDomoticasByRoomsId(roomsId: string) {
    const {data: domoticas} = useSuspenseQuery<DomoticaControl[]>({
        queryKey: ["DomoticasByRooms", roomsId],
        queryFn: () => getDomoticasByRoomsId(roomsId),
    })

    return {
        domoticas: domoticas
    };
}


export function useGetDomoticaByRoomIdAndPosition(roomsId: string, x: number, y: number ) {
    const {data: domotica} = useSuspenseQuery<DomoticaControl | null>({
        queryKey: ["DomoticaByPosition", roomsId, x, y],
        queryFn: () => getDomoticaByRoomIdAndPosition(roomsId, x, y),
    })

    return { selectedDomotica: domotica };
}

export function useDomotica(id: string) {
    const {data: domotica} = useSuspenseQuery({
        queryKey: ["domoticas", id],
        queryFn: () => getDomotica(id)
    })

    return {
        domotica: domotica
    };
}

export function useAddDomotica(roomsId: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newDomotica: NewDomoticaDto) => {
                return addDomotica(newDomotica)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['DomoticasByRooms', roomsId]}),
        })

    return {
        isPending,
        isError,
        addNewDomotica: mutate,
    }
}

export function useRemoveDomotica() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (id: string) => removeDomotica(id),
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['domoticas']}),
        })

    return {
        isPending,
        isError,
        removeDomotica: mutate,
    }
}

export function useUpdateDomotica() {
    const queryClient = useQueryClient();

    const {mutate, isPending, isError} = useMutation({
        mutationFn: ({id, data}: { id: string, data: NewDomoticaDto }) =>
            updateDomotica(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["DomoticasByRooms"]});
        },
    });

    return {
        isPending,
        isError,
        updateDomotica: mutate,
    };
}