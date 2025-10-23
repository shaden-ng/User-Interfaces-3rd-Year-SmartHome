import {Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import type {DomoticaFormValues} from "../../../validation/domoticaschema.ts";
import { useState } from "react";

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
                        <MenuItem value="light-switch">Light Switch</MenuItem>
                        <MenuItem value="heater">Heater</MenuItem>
                        <MenuItem value="door-lock">Door Lock</MenuItem>
                        <MenuItem value="audio">Audio</MenuItem>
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

