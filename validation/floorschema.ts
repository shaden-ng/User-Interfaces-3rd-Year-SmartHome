import { z } from "zod"
import {
    MAX_DESCRIPTION_LENGTH,
    MAX_NAME_LENGTH, FLOOR_MIN_HEIGHT,
    MIN_NAME_LENGTH,
    FLOOR_MIN_WIDTH, FLOOR_MIN_X, FLOOR_MIN_Y
} from "../src/services/utils/configuration.ts";

export const floorSchema = z.object({
    name: z.string()
        .min(MIN_NAME_LENGTH, `Min ${MIN_NAME_LENGTH} characters`)
        .max(MAX_NAME_LENGTH, `Max ${MAX_NAME_LENGTH} characters`),
    width: z.number().min(FLOOR_MIN_WIDTH, "Must be at least 1"),
    height: z.number().min(FLOOR_MIN_HEIGHT, "Must be at least 1"),
    x: z.number().min(FLOOR_MIN_X, "Must be at least 1"),
    y: z.number().min(FLOOR_MIN_Y, "Must be at least 1"),
    description: z.string().max(MAX_DESCRIPTION_LENGTH, `Max ${MAX_DESCRIPTION_LENGTH} characters`)
})

export type FloorFormValues = z.infer<typeof floorSchema>
