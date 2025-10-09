import {getFloor} from "../services/api/floorServices.ts";
import {useSuspenseQuery} from "@tanstack/react-query";

export function useFloors(id: string) {
    const {data: floor} = useSuspenseQuery({
        queryKey: ["floors", id],
        queryFn: () => getFloor(id)
    })

    return floor
}