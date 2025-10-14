import type {Floor} from "../../../model/floor.ts";
import "./FloorViewBig.scss"
import {FLOOR_MAX_HEIGHT, FLOOR_MAX_WIDTH} from "../../../services/utils/configuration.ts";
import {RoomView} from "../../room/RoomView.tsx";
import {useGetRoomsByFloorId} from "../../../hooks/useRooms.ts";

interface FloorProps {
    floor: Floor
}

export function FloorViewBig({floor}: FloorProps) {
    // const widthPercent = (floor.width / FLOOR_MAX_WIDTH) * 100;
    // const heightPercent = (floor.height / FLOOR_MAX_HEIGHT) * 100;
    // const leftPercent = (floor.x / FLOOR_MAX_WIDTH) * 100;
    // const topPercent = (floor.y / FLOOR_MAX_HEIGHT) * 100;

    const {rooms, isLoading, error} = useGetRoomsByFloorId(floor.id);

    if (isLoading) return <p>Loading rooms...</p>;
    if (error) return <p>Error loading rooms: {error.message}</p>;

    return (
        <div>
            <h2 className={"floor-name"}>Floor Plan</h2>
            <div className={"floor-plan"} style={{width: FLOOR_MAX_WIDTH, height: FLOOR_MAX_HEIGHT}}>
                <h3 className={"floor-name"}>{floor.name}</h3>
                <div className={"floor"}
                     style={{width: floor.width, height: floor.height, top: floor.y, left: floor.x}}>
                    {rooms.map((room) => (
                        <RoomView room={room} floor={floor}></RoomView>
                    ))}
                </div>
            </div>
        </div>
    )
}