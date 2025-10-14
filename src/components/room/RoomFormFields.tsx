import {useFormContext} from "react-hook-form";
import {Stack, TextField} from "@mui/material";
import {
    MAX_DESCRIPTION_LENGTH,
    MAX_NAME_LENGTH,
    ROOM_MAX_HEIGHT,
    ROOM_MAX_WIDTH,
    ROOM_MAX_X,
    ROOM_MAX_Y, ROOM_MIN_HEIGHT, ROOM_MIN_WIDTH, ROOM_MIN_X, ROOM_MIN_Y
} from "../../services/utils/configuration.ts";
import type {RoomFormValues} from "../../../validation/roomschema.ts";

export function RoomFormFields() {
    const {
        register,
        formState: {errors},
    } = useFormContext<RoomFormValues>()


    return (
        <Stack spacing={2}>
            <TextField
                label="Floor Name"
                fullWidth
                error={!!errors.name}
                helperText={errors.name?.message}
                slotProps={{
                    input: {
                        inputProps: {maxLength: MAX_NAME_LENGTH}
                    }
            }}
                {...register("name")}
            />

            <TextField
                label="Description"
                fullWidth
                multiline
                rows={3}
                error={!!errors.description}
                helperText={errors.description?.message}
                slotProps={{input: {inputProps: {maxLength: MAX_DESCRIPTION_LENGTH}}}}
                {...register("description")}
            />

            <Stack direction="row" spacing={1}>
                {/*TODO HOW TO DO INPUT AS NUMBER*/}
                <TextField
                    type="number"
                    label="Width"
                    fullWidth
                    error={!!errors.width}
                    helperText={errors.width?.message}
                    slotProps={{input: {inputProps: {min: ROOM_MIN_WIDTH, max: ROOM_MAX_WIDTH}}}}
                    {...register("width", { valueAsNumber: true })}
                />

                <TextField
                    type="number"
                    label="Heigth"
                    fullWidth
                    error={!!errors.height}
                    helperText={errors.height?.message}
                    slotProps={{input: {inputProps: {min: ROOM_MIN_HEIGHT, max: ROOM_MAX_HEIGHT}}}}
                    {...register("height", { valueAsNumber: true })} // <--- add valueAsNumber
                />
            </Stack>
            <Stack direction="row" spacing={1}>

                <TextField
                    type="number"
                    label="X"
                    fullWidth
                    error={!!errors.x}
                    helperText={errors.x?.message}
                    slotProps={{input: {inputProps: {min: ROOM_MIN_X, max: ROOM_MAX_X}}}}
                    {...register("x", { valueAsNumber: true })}
                />

                <TextField
                    type="number"
                    label="Y"
                    fullWidth
                    error={!!errors.y}
                    helperText={errors.y?.message}
                    slotProps={{input: {inputProps: {min: ROOM_MIN_Y, max: ROOM_MAX_Y}}}}
                    {...register("y", { valueAsNumber: true })} // <--- add valueAsNumber
                />
            </Stack>
        </Stack>
    )
}
