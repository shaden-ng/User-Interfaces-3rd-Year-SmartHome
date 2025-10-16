import type {Floor} from "../../../model/floor.ts";
import "./FloorViewBig.scss"
import {FLOOR_MAX_HEIGHT, FLOOR_MAX_WIDTH} from "../../../services/utils/configuration.ts";
import {RoomViewSmall} from "../../room/roomView/RoomViewSmall.tsx";
import {useGetRoomsByFloorId} from "../../../hooks/useRooms.ts";
import {Box} from "@mui/material";

interface FloorProps {
    floor: Floor
}

export function FloorViewBig({floor}: FloorProps) {
    // const widthPercent = (floor.width / FLOOR_MAX_WIDTH) * 100;
    // const heightPercent = (floor.height / FLOOR_MAX_HEIGHT) * 100;
    // const leftPercent = (floor.x / FLOOR_MAX_WIDTH) * 100;
    // const topPercent = (floor.y / FLOOR_MAX_HEIGHT) * 100;

    const {rooms} = useGetRoomsByFloorId(floor.id);

    return (
        <div>
            <h2 className={"floor-name"}>Floor Plan</h2>
            <Box
                className={"floor-plan"}
                style={{
                    width: FLOOR_MAX_WIDTH + 3, // +3 for no overlapping
                    height: FLOOR_MAX_HEIGHT + 3,
                    position: "relative", // needed for absolute children
                }}
            >
                <h3 className={"floor-name"}
                    style={{
                        position: "absolute",
                        top: floor.y - 30, // place above floor (adjust -25 as needed)
                        left: floor.x,
                        margin: 0,
                    }}
                >
                    {floor.name}
                </h3>
                <div className={"floor"}
                     style={{
                         width: floor.width,
                         height: floor.height,
                         top: floor.y,
                         left: floor.x,
                     }}>
                    {
                        rooms.map((room) => (
                        <RoomViewSmall key={room.id} room={room} floor={floor}></RoomViewSmall>
                    ))
                    }
                </div>
            </Box>
        </div>
    )
}