import "./RoomViewBig.scss"
import {Box} from "@mui/material";
import type {Room} from "../../../model/room.ts";
import {ROOM_MAX_HEIGHT, ROOM_MAX_WIDTH} from "../../../services/utils/configuration.ts";
import React from 'react';

interface RoomProps {
    room: Room
}

export function RoomViewBig({room}: RoomProps) {
    const widthPercent = ((room.width / ROOM_MAX_WIDTH) * 100) * 10;
    const heightPercent = ((room.height / ROOM_MAX_HEIGHT) * 100) * 10;
    // const leftPercent = (room.x / ROOM_MAX_WIDTH) * 100;
    // const topPercent = (room.y / ROOM_MAX_HEIGHT) * 100;
    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        const x = event.clientX;
        const y = event.clientY;
        console.log(`Clicked at X: ${x}, Y: ${y}`);
    };

    return (
        <div>
            <h2 className={"room-name"}>{room.name}</h2>
            <Box
                className={"room-big"}
                style={{
                    width: widthPercent,
                    height: heightPercent,
                    maxWidth: "80vw", // for mobile
            }}
                onClick={handleClick}
            >
                {/*<div className={"room"}*/}
                {/*     style={{width: widthPercent, height: heightPercent, top: topPercent, left: leftPercent}}>*/}
                {/*</div>*/}
            </Box>
        </div>
    )
}