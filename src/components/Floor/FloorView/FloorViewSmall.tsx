import type {Floor} from "../../../model/floor.ts";
import {Box} from "@mui/material";
import "./FloorViewBig.css"

interface FloorProps {
    floor: Floor
}

export function FloorViewSmall({floor}: FloorProps) {
    return (
        <div>
            <Box sx={{
                width: floor.width,
                height: floor.height * 0.3,
                backgroundColor: "gray",
                borderRadius: 4,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                my: 2
            }}>
                <h3 className={"floor-name"}>{floor.name}</h3>
            </Box>
        </div>
    )
}