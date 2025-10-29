import {Box} from "@mui/material";
import type {Room} from "../../../model/room.ts";
import type {Floor} from "../../../model/floor.ts";
import {Link} from "react-router-dom";

interface RoomProps {
    room: Room
    floor: Floor
}

export function RoomViewSmall({room, floor}: RoomProps) {
    const widthPercent = (room.width / floor.width) * 100;
    const heightPercent = (room.height / floor.height) * 100;
    const leftPercent = (room.x / floor.width) * 100;
    const topPercent = (room.y / floor.height) * 100;
    // const {domoticas} = useGetDomoticasByRoomsId(room.id);

    return (
        <Link to={`/floors/${floor.id}/rooms/${room.id}`}>
            <Box className="room" sx={{
                width: `${widthPercent}%`,
                height: `${heightPercent}%`,
                top: `${topPercent}%`,
                left: `${leftPercent}%`,
            }}>
                <h3 className={"room-name"}>{room.name}</h3>
                {/*TODO show domoticas*/}
            </Box>
        </Link>
    )
}