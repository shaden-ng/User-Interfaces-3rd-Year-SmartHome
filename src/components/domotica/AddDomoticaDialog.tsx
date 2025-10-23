import type {DomoticaFormValues} from "../../../validation/domoticaschema.ts";
import {BaseDomoticaDialog} from "./BaseDomoticaDialog.tsx";
import {useState} from "react";
import {
    AUDIO_DEFAULT_PLAYLIST,
    AUDIO_DEFAULT_VOLUME,
    DOOR_LOCK_DEFAULT_VALUE,
    HEATER_DEFAULT_VALUE,
    LIGHT_SWITCH_DEFAULT_BRIGHTNESS,
    LIGHT_SWITCH_DEFAULT_VALUE
} from "../../services/utils/configuration.ts";

interface DomoticaDialogProps {
    isOpen: boolean;
    onAddDomotica: (values: DomoticaFormValues) => void;
    onClose: () => void;
}

function AddDomoticaDialog({isOpen, onAddDomotica, onClose}: DomoticaDialogProps) {
    const [type, setType] = useState<DomoticaFormValues["type"]>("light-switch");

    const defaultValuesByType: Record<DomoticaFormValues["type"], DomoticaFormValues> = {
        "light-switch": {
            type: "light-switch",
            name: "",
            description: "",
            upcCode: 0,
            x: 0,
            y: 0,
            isOn: LIGHT_SWITCH_DEFAULT_VALUE,
            brightness: LIGHT_SWITCH_DEFAULT_BRIGHTNESS
        },
        "heater": {
            type: "heater",
            name: "",
            description: "",
            upcCode: 0,
            x: 0,
            y: 0,
            temperature: HEATER_DEFAULT_VALUE
        },
        "door-lock": {
            type: "door-lock",
            name: "",
            description: "",
            upcCode: 0,
            x: 0,
            y: 0,
            isLocked: false,
            isOpen: DOOR_LOCK_DEFAULT_VALUE
        },
        "audio": {
            type: "audio",
            name: "",
            description: "",
            upcCode: 0,
            x: 0,
            y: 0,
            volume: AUDIO_DEFAULT_VOLUME,
            playlist: AUDIO_DEFAULT_PLAYLIST
        },
    }

    return (
        <>
            {/* BaseDomoticaDialog renders the correct fields for the selected type */}
            <BaseDomoticaDialog
                isOpen={isOpen}
                onSubmit={onAddDomotica}
                onClose={onClose}
                defaultValues={defaultValuesByType[type]}
                submitLabel="Create Domotica"
            />
        </>
    )
}

export default AddDomoticaDialog
