import React from "react";
import {Box, Tooltip} from "@mui/material";
import type {DomoticaControl} from "../../../model/baseControl.ts";
import LightOutlinedIcon from "@mui/icons-material/LightOutlined";
import DeviceThermostatIcon from "@mui/icons-material/DeviceThermostat";
import SensorDoorOutlinedIcon from "@mui/icons-material/SensorDoorOutlined";
import AudiotrackIcon from "@mui/icons-material/Audiotrack";
import MeetingRoomOutlinedIcon from '@mui/icons-material/MeetingRoomOutlined';

interface DomoticaIconProps {
    domotica: DomoticaControl;
}

export function DomoticaIcon({domotica}: DomoticaIconProps) {
    let IconComponent: React.ElementType;
    let color: string | undefined;
    const style: React.CSSProperties = {};

    switch (domotica.type) {
        case "light-switch":
            IconComponent = LightOutlinedIcon;
            if (domotica.isOn) {
                const blur1 = 2 + ((100 - domotica.brightness) / 100) * 16;  // 2–18px
                const blur2 = 4 + ((100 - domotica.brightness) / 100) * 32; // 8–24px
                style.filter = `
                    drop-shadow(0 0 ${blur1}px yellow)
                    drop-shadow(0 0 ${blur2}px yellow)
                    `;
            } else {
                style.filter = "none";
            }
            break;
        case "heater":
            IconComponent = DeviceThermostatIcon;
            color = domotica.temperature < 15 ? "blue" : "red";
            break;
        case "door-lock":
            IconComponent = domotica.isOpen ? MeetingRoomOutlinedIcon : SensorDoorOutlinedIcon;
            color = domotica.isLocked ? "red" : "";
            break;
        case "audio":
            IconComponent = AudiotrackIcon;
            color = "blue";
            break;
    }

    return (
        <Tooltip title={`${domotica.name}`}>
            <Box
                sx={{
                    position: "absolute",
                    left: `${domotica.x}%`,
                    top: `${domotica.y}%`,
                    transform: "translate(-50%, -50%)", // center the icon
                    cursor: "pointer",
                    color,
                    transition: "filter 0.3s ease, color 0.3s ease",
                }}
                style={style}
            >
                <IconComponent fontSize="large"/>
                {domotica.type === "heater" && (
                    <Box
                        sx={{
                            position: "absolute",
                            bottom: -8,
                            fontSize: "0.75rem",
                            fontWeight: "bold",
                            color: "inherit",
                        }}
                    >
                        {domotica.temperature}°
                    </Box>
                )}
            </Box>
        </Tooltip>
    );
}
