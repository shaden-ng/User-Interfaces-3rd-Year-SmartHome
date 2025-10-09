import type {Floor} from "../model/floor.ts";
import {Box} from "@mui/material";

interface FloorProps {
    floor: Floor
}

export function FloorView({floor}: FloorProps) {
    return (
        <div>
            <h3>{floor.name}</h3>
            <Box sx={{
                width: floor.width,
                height: floor.height,
                backgroundColor: "gray"
            }}>

            </Box>
        </div>
    )
}