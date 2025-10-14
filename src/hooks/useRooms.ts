import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {
    addRoom,
    getAllRooms,
    getRoom,
    getRoomsByFloorId,
    removeRoom,
    updateRoom
} from "../services/api/roomServices.ts";
import type {NewRoomDto, Room} from "../model/room.ts";

export function useGetAllRooms() {
    const {data: rooms, isLoading, error} = useQuery<Room[]>({
        queryKey: ["rooms"],
        queryFn: getAllRooms
    })

    return {
        rooms: rooms,
        isLoading,
        error
    };
}

export function useGetRoomsByFloorId(floorId: string) {
    const {data: rooms = [], isLoading, error} = useQuery<Room[]>({
        queryKey: ["roomsByFloor", floorId],
        queryFn: () => getRoomsByFloorId(floorId),
    });

    return {
        rooms: rooms,
        isLoading,
        error
    }
}

export function useGetRoom(id: string) {
    const {data: room, isLoading, error} = useQuery({
        queryKey: ["rooms", id],
        queryFn: () => getRoom(id)
    })

    return {
        room: room,
        isLoading,
        error
    };
}

export function useAddRoom() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newRoom: NewRoomDto) => {
                return addRoom(newRoom)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['rooms']}),
        })

    return {
        isPending,
        isError,
        addNewRoom: mutate,
    }
}

export function useRemoveRoom() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (id: string) => removeRoom(id),
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['rooms']}),
        })

    return {
        isPending,
        isError,
        removeRoom: mutate,
    }
}

export function useUpdateRoom() {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError } = useMutation({
        mutationFn: ({ id, data }: { id: string, data: NewRoomDto }) =>
            updateRoom(id, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["rooms"] })
    });

    return {
        isPending,
        isError,
        updateRoom: mutate,
    };
}