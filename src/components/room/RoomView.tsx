import {Box} from "@mui/material";
import type {Room} from "../../model/room.ts";
import type {Floor} from "../../model/floor.ts";

interface RoomProps {
    room: Room
    floor: Floor
}

export function RoomView({room, floor}: RoomProps) {
    const widthPercent = (room.width / floor.width) * 100;
    const heightPercent = (room.height / floor.height) * 100;
    const leftPercent = (room.x / floor.x) * 100;
    const topPercent = (room.y / floor.y) * 100;

    return (
        <div>
            <div>
                <Box className="room" sx={{
                    width: `${widthPercent}%`,
                    height: `${heightPercent}%`,
                    left: `${leftPercent}%`,
                    top: `${topPercent}%`,
                }}>
                    <h3 className={"room-name"}>{room.name}</h3>
                </Box>
            </div>
        </div>
    )
}