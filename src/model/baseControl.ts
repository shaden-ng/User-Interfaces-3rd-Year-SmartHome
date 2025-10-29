import type {Playlist} from "./playlist.ts";

export type DomoticaType = "light-switch" | "heater" |"door-lock" | "audio";

export type BaseControl = {
    id: number
    roomsId: string
    type: DomoticaType
    name: string
    description: string
    upcCode: number
    x: number
    y: number
}

export type LightControl = BaseControl & {
    type: "light-switch"
    isOn: boolean
    brightness: number // 0–100
}

export type HeaterControl = BaseControl & {
    type: "heater"
    temperature: number // 10–30
    // preset?: "low" | "comfort" | "warm" | "vacation"
}

export type DoorLockControl = BaseControl & {
    type: "door-lock"
    isLocked: boolean
    isOpen: boolean
}

export type AudioControl = BaseControl & {
    type: "audio"
    volume: number
    playlist: Playlist
}

export type DomoticaControl =
    | LightControl
    | HeaterControl
    | DoorLockControl
    | AudioControl

export type NewDomoticaDto = Omit<DomoticaControl, "id">
