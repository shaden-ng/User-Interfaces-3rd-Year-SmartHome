import { z } from "zod"
import {
    MAX_DESCRIPTION_LENGTH,
    MAX_NAME_LENGTH,
    ROOM_MIN_HEIGHT,
    MIN_NAME_LENGTH,
    ROOM_MIN_WIDTH, ROOM_MIN_X, ROOM_MIN_Y
} from "../src/services/utils/configuration";

export const roomSchema = z.object({
    name: z.string()
        .min(MIN_NAME_LENGTH, `Min ${MIN_NAME_LENGTH} characters`)
        .max(MAX_NAME_LENGTH, `Max ${MAX_NAME_LENGTH} characters`),
    width: z.number().min(ROOM_MIN_WIDTH, "Must be at least 1"),
    height: z.number().min(ROOM_MIN_HEIGHT, "Must be at least 1"),
    x: z.number().min(ROOM_MIN_X, "Must be at least 1"),
    y: z.number().min(ROOM_MIN_Y, "Must be at least 1"),
    description: z.string().max(MAX_DESCRIPTION_LENGTH, `Max ${MAX_DESCRIPTION_LENGTH} characters`)
})

export type RoomFormValues = z.infer<typeof roomSchema>
