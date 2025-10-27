import {Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import type {DomoticaFormValues} from "../../../validation/domoticaschema.ts";
import { useState } from "react";
import LightOutlinedIcon from '@mui/icons-material/LightOutlined';
import SensorDoorOutlinedIcon from '@mui/icons-material/SensorDoorOutlined';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';

interface SelectDomoticaTypeDialogProps {
    isOpen: boolean
    onSubmit: (type: DomoticaFormValues["type"]) => void
    onClose: () => void
}

export function SelectDomoticaTypeDialog({isOpen, onSubmit, onClose }: SelectDomoticaTypeDialogProps) {
    const [type, setType] = useState<DomoticaFormValues["type"] | "">(""); // state for selection

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <DialogTitle>Select Domotica Type</DialogTitle>
            <DialogContent>
                <FormControl fullWidth margin="normal">
                    <InputLabel id="domotica-type-label">Device Type</InputLabel>
                    <Select
                        labelId="domotica-type-label"
                        value={type}
                        label="Device Type"
                        onChange={(e) => setType(e.target.value as DomoticaFormValues["type"])}
                    >
                        <MenuItem value="light-switch"><LightOutlinedIcon/></MenuItem>
                        <MenuItem value="heater"><DeviceThermostatIcon/></MenuItem>
                        <MenuItem value="door-lock"><SensorDoorOutlinedIcon/></MenuItem>
                        <MenuItem value="audio"><AudiotrackIcon/></MenuItem>
                    </Select>
                </FormControl>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} variant="outlined" color="secondary">Cancel</Button>
                <Button
                    onClick={() => type && onSubmit(type)}
                    variant="contained"
                    color="primary"
                    disabled={!type}
                >
                    Next
                </Button>
            </DialogActions>
        </Dialog>
    );
}

