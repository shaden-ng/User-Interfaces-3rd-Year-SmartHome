import {z} from "zod"
import {
    AUDIO_MAX_VOLUME,
    AUDIO_MIN_VOLUME,
    DOMOTICA_MIN_X, DOMOTICA_MIN_Y,
    DOMOTICA_UPC_CODE_LENGTH,
    HEATER_MAX_VALUE, HEATER_MIN_VALUE, LIGHT_SWITCH_MAX_BRIGHTNESS, LIGHT_SWITCH_MIN_BRIGHTNESS,
    MAX_DESCRIPTION_LENGTH,
    MAX_NAME_LENGTH,
    MIN_NAME_LENGTH,
} from "../src/services/utils/configuration";
import {playlistSchema} from "./playlistschema.ts";

export const baseDomoticaSchema = z.object({
    roomsId: z.string(),
    name: z.string()
        .min(MIN_NAME_LENGTH, `Min ${MIN_NAME_LENGTH} characters`)
        .max(MAX_NAME_LENGTH, `Max ${MAX_NAME_LENGTH} characters`),
    description: z.string().max(MAX_DESCRIPTION_LENGTH, `Max ${MAX_DESCRIPTION_LENGTH} characters`),
    upcCode: z.number().refine(val => val.toString().length === DOMOTICA_UPC_CODE_LENGTH, {
        message: `Must be ${DOMOTICA_UPC_CODE_LENGTH} long`
    }),
    x: z.number().min(DOMOTICA_MIN_X, "Must be at least 1"),
    y: z.number().min(DOMOTICA_MIN_Y, "Must be at least 1"),
})

const lightControlSchema = baseDomoticaSchema.extend({
    type: z.literal("light-switch"),
    isOn: z.boolean(),
    brightness: z.number().min(LIGHT_SWITCH_MIN_BRIGHTNESS).max(LIGHT_SWITCH_MAX_BRIGHTNESS),
})

const heaterControlSchema = baseDomoticaSchema.extend({
    type: z.literal("heater"),
    temperature: z.number().min(HEATER_MIN_VALUE).max(HEATER_MAX_VALUE),
    // preset: z.enum(["low", "comfort", "warm", "vacation"]).optional(),
})

const doorLockControlSchema = baseDomoticaSchema.extend({
    type: z.literal("door-lock"),
    isLocked: z.boolean(),
    isOpen: z.boolean() ,
})

const audioControlSchema = baseDomoticaSchema.extend({
    type: z.literal("audio"),
    volume: z.number().min(AUDIO_MIN_VOLUME).max(AUDIO_MAX_VOLUME),
    playlist: playlistSchema,
})

// Discriminated union schema for any DomoticaControl
export const domoticaControlSchema = z.discriminatedUnion("type", [
    lightControlSchema,
    heaterControlSchema,
    doorLockControlSchema,
    audioControlSchema,
])

export type DomoticaFormValues = z.infer<typeof domoticaControlSchema>
