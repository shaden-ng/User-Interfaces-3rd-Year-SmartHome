    import type {Floor} from "../model/floor.ts";
    import {Box} from "@mui/material";
    import "./FloorViewBig.css"

    interface FloorProps {
        floor: Floor
    }

    export function FloorViewBig({floor}: FloorProps) {
        return (
            <div>
                <h3 className={"floor-name"}>{floor.name}</h3>
                <Box sx={{
                    width: floor.width,
                    height: floor.height,
                    backgroundColor: "gray",
                    borderRadius: 4,
                }}>
                </Box>
            </div>
        )
    }