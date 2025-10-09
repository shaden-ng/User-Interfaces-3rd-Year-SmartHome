import {getFloor} from "../services/api/floorServices.ts";
import {useQuery} from "@tanstack/react-query";

export function useFloors(id: string) {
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