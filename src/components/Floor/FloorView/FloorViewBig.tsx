import type {Floor} from "../../../model/floor.ts";
import {Box} from "@mui/material";
import "./FloorViewBig.scss"
import {FLOOR_MAX_HEIGHT, FLOOR_MAX_WIDTH} from "../FloorFormFields.tsx";

interface FloorProps {
    floor: Floor
    maxSize?: number
}

export function FloorViewBig({floor}: FloorProps) {
    const widthPercent = (floor.width / FLOOR_MAX_WIDTH) * 100;
    const heightPercent = (floor.height / FLOOR_MAX_HEIGHT) * 100;
    const leftPercent = (floor.x / FLOOR_MAX_WIDTH) * 100;
    const topPercent = (floor.y / FLOOR_MAX_HEIGHT) * 100;

    return (
        <div>
            <h3 className={"floor-name"}>{floor.name}</h3>
            <div className={"floor-plan"} style={{width: FLOOR_MAX_WIDTH, height: FLOOR_MAX_HEIGHT}}>
                <Box className={"floor"} sx={{
                    width: `${widthPercent}%`,
                    height: `${heightPercent}%`,
                    position: "absolute",  // needed for top/left positioning
                    left: `${leftPercent}%`,
                    top: `${topPercent}%`
                }}>
                </Box>
            </div>
        </div>
    )
}