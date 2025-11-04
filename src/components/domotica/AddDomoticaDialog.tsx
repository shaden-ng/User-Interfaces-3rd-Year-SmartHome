import type {DomoticaFormValues} from "../../../validation/domoticaschema.ts";
import {BaseDomoticaDialog} from "./BaseDomoticaDialog.tsx";
import {
    AUDIO_DEFAULT_PLAYLIST,
    AUDIO_DEFAULT_VOLUME,
    DOOR_LOCK_DEFAULT_VALUE,
    HEATER_DEFAULT_VALUE,
    LIGHT_SWITCH_DEFAULT_BRIGHTNESS,
    LIGHT_SWITCH_DEFAULT_VALUE
} from "../../services/utils/configuration.ts";
import type {DomoticaType} from "../../model/baseControl.ts";

interface DomoticaDialogProps {
    isOpen: boolean;
    onAddDomotica: (values: DomoticaFormValues) => void;
    onClose: () => void;
    type: DomoticaType
    roomId: string
}

function AddDomoticaDialog({isOpen, onAddDomotica, onClose, type, roomId}: DomoticaDialogProps) {

    const defaultValuesByType: Record<DomoticaFormValues["type"], DomoticaFormValues> = {
        "light-switch": {
            roomsId: roomId,
            type: "light-switch",
            name: "",
            description: "",
            upcCode: 0,
            x: 2,
            y: 2,
            isOn: LIGHT_SWITCH_DEFAULT_VALUE,
            brightness: LIGHT_SWITCH_DEFAULT_BRIGHTNESS
        },
        "heater": {
            roomsId: roomId,
            type: "heater",
            name: "",
            description: "",
            upcCode: 0,
            x: 2,
            y: 2,
            temperature: HEATER_DEFAULT_VALUE
        },
        "door-lock": {
            roomsId: roomId,
            type: "door-lock",
            name: "",
            description: "",
            upcCode: 0,
            x: 2,
            y: 2,
            isLocked: false,
            isOpen: DOOR_LOCK_DEFAULT_VALUE
        },
        "audio": {
            roomsId: roomId,
            type: "audio",
            name: "",
            description: "",
            upcCode: 0,
            x: 2,
            y: 2,
            volume: AUDIO_DEFAULT_VOLUME,
            playlist: {
                name: AUDIO_DEFAULT_PLAYLIST
            }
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
                type={type}
                submitLabel={"Add Domotica"}
            />
        </>
    )
}

export default AddDomoticaDialog
