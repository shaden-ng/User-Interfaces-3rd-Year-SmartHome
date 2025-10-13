import type {Floor} from "../../../model/floor.ts";
import {Box} from "@mui/material";
import "./FloorViewSmall.scss"

interface FloorProps {
    floor: Floor
}

export function FloorViewSmall({floor}: FloorProps) {
    return (
        <div>
            <Box className={"floor-small"}>
                <h3 className={"floor-name"}>{floor.name}</h3>
            </Box>
        </div>
    )
}