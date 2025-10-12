import { z } from "zod"

const MIN_NAME_LENGTH = 2
const MAX_NAME_LENGTH = 20
const MAX_DESCRIPTION_LENGTH = 200

export const floorSchema = z.object({
    name: z.string()
        .min(MIN_NAME_LENGTH, `Min ${MIN_NAME_LENGTH} characters`)
        .max(MAX_NAME_LENGTH, `Max ${MAX_NAME_LENGTH} characters`),
    width: z.number().min(1, "Must be at least 1"),
    height: z.number().min(1, "Must be at least 1"),
    x: z.number().min(1, "Must be at least 1"),
    y: z.number().min(1, "Must be at least 1"),
    description: z.string().max(MAX_DESCRIPTION_LENGTH, `Max ${MAX_DESCRIPTION_LENGTH} characters`)
})

export type FloorFormValues = z.infer<typeof floorSchema>
