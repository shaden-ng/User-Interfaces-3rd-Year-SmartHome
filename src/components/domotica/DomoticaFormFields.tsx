import {useFormContext} from "react-hook-form";
import {Stack, TextField} from "@mui/material";
import {DOMOTICA_UPC_CODE_LENGTH, MAX_DESCRIPTION_LENGTH, MAX_NAME_LENGTH} from "../../services/utils/configuration.ts";
import type {DomoticaFormValues} from "../../../validation/domoticaschema.ts";

export function DomoticaFormFields() {
    const {
        register,
        formState: {errors},
    } = useFormContext<DomoticaFormValues>()


    return (
        <Stack spacing={2}>
            <TextField
                label="Name"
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

            <TextField
                label="UPC Code"
                fullWidth
                multiline
                rows={3}
                error={!!errors.upcCode}
                helperText={errors.upcCode?.message}
                slotProps={{input: {inputProps: {minLength: DOMOTICA_UPC_CODE_LENGTH, maxLength: DOMOTICA_UPC_CODE_LENGTH}}}}
                {...register("upcCode")}
            />
        </Stack>
    )
}
