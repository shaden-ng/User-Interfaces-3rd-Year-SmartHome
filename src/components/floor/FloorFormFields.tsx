import {useFormContext} from "react-hook-form";
import {Stack, TextField} from "@mui/material";
import type {FloorFormValues} from "../../../validation/floorschema.ts";
import {
    FLOOR_MAX_HEIGHT,
    FLOOR_MAX_WIDTH,
    FLOOR_MAX_X,
    FLOOR_MAX_Y, FLOOR_MIN_HEIGHT, FLOOR_MIN_WIDTH, FLOOR_MIN_X, FLOOR_MIN_Y,
    MAX_DESCRIPTION_LENGTH,
    MAX_NAME_LENGTH
} from "../../services/utils/configuration.ts";

export function FloorFormFields() {
    const {
        register,
        formState: {errors},
    } = useFormContext<FloorFormValues>()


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
                    slotProps={{input: {inputProps: {min: FLOOR_MIN_WIDTH, max: FLOOR_MAX_WIDTH}}}}
                    {...register("width", { valueAsNumber: true })}
                />

                <TextField
                    type="number"
                    label="Heigth"
                    fullWidth
                    error={!!errors.height}
                    helperText={errors.height?.message}
                    slotProps={{input: {inputProps: {min: FLOOR_MIN_HEIGHT, max: FLOOR_MAX_HEIGHT}}}}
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
                    slotProps={{input: {inputProps: {min: FLOOR_MIN_X, max: FLOOR_MAX_X}}}}
                    {...register("x", { valueAsNumber: true })}
                />

                <TextField
                    type="number"
                    label="Y"
                    fullWidth
                    error={!!errors.y}
                    helperText={errors.y?.message}
                    slotProps={{input: {inputProps: {min: FLOOR_MIN_Y, max: FLOOR_MAX_Y}}}}
                    {...register("y", { valueAsNumber: true })} // <--- add valueAsNumber
                />
            </Stack>
        </Stack>
    )
}
