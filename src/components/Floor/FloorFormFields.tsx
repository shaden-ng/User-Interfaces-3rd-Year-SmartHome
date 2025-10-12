import {useFormContext} from "react-hook-form";
import {Stack, TextField} from "@mui/material";
import type {FloorFormValues} from "../../../validation/floorschema.ts";

const MAX_NAME_LENGTH = 20
const MAX_DESCRIPTION_LENGTH = 200
const MAX_SIZE = 1000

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

                <TextField
                    type="number"
                    label="Width"
                    fullWidth
                    error={!!errors.width}
                    helperText={errors.width?.message}
                    slotProps={{input: {inputProps: {min: 1, max: MAX_SIZE}}}}
                    {...register("width", { valueAsNumber: true })}
                />

                <TextField
                    type="number"
                    label="Heigth"
                    fullWidth
                    error={!!errors.height}
                    helperText={errors.height?.message}
                    slotProps={{input: {inputProps: {min: 1, max: MAX_SIZE}}}}
                    {...register("height", { valueAsNumber: true })} // <--- add valueAsNumber
                />
            </Stack>
        </Stack>
    )
}
