/* eslint-disable @typescript-eslint/ban-ts-comment */
import {useFormContext, Controller} from "react-hook-form";
import {Stack, TextField, Checkbox, FormControlLabel} from "@mui/material";
import {
    MAX_DESCRIPTION_LENGTH,
    MAX_NAME_LENGTH
} from "../../services/utils/configuration.ts";
import type {DomoticaFormValues} from "../../../validation/domoticaschema.ts";
import type {DomoticaType} from "../../model/baseControl.ts";

export function DomoticaFormFields({type}: { type: DomoticaType }) {
    const {control, formState: {errors}} = useFormContext<DomoticaFormValues>();

    const commonFields = (
        <>
            <Controller
                name="name"
                control={control}
                render={({field}) => (
                    <TextField
                        {...field}
                        label="Name"
                        fullWidth
                        error={!!errors.name}
                        helperText={errors.name?.message}
                        slotProps={{
                            input: {
                                inputProps: {maxLength: MAX_NAME_LENGTH},
                            },
                        }}
                    />
                )}
            />

            <Controller
                name="description"
                control={control}
                render={({field}) => (
                    <TextField
                        {...field}
                        label="Description"
                        fullWidth
                        multiline
                        rows={3}
                        error={!!errors.description}
                        helperText={errors.description?.message}
                        slotProps={{
                            input: {
                                inputProps: {maxLength: MAX_DESCRIPTION_LENGTH},
                            }
                        }}
                    />
                )}
            />

            <Controller
                name="upcCode"
                control={control}
                render={({field}) => (
                    <TextField
                        {...field}
                        label="UPC Code"
                        type={"number"}
                        fullWidth
                        error={!!errors.upcCode}
                        helperText={errors.upcCode?.message}
                        onChange={(e) =>
                            field.onChange(
                                e.target.value === ""
                                    ? 0
                                    : (e.target as HTMLInputElement).valueAsNumber // convert to number
                            )
                        }
                    />
                )}
            />
        </>
    );

    switch (type) {
        case "light-switch":
            return (
                <Stack spacing={2}>
                    {commonFields}
                        <Controller
                            name="isOn"
                            control={control}
                            render={({field}) => (
                                <FormControlLabel
                                    control={<Checkbox {...field} checked={field.value}/>}
                                    label="ON"
                                />
                            )}
                        />
                    <Controller
                        name="brightness"
                        control={control}
                        render={({field}) => (
                            <TextField
                                {...field}
                                label="Brightness Level"
                                type="number"
                                onChange={(e) => field.onChange(Number(e.target.value))}
                                // @ts-ignore
                                error={!!errors?.brightness}
                                // @ts-ignore
                                helperText={errors.brightness?.message}
                            />
                        )}
                    />
                </Stack>
            );

        case "heater":
            return (
                <Stack spacing={2}>
                    {commonFields}
                    <Controller
                        name="temperature"
                        control={control}
                        render={({field}) => (
                            <TextField
                                {...field}
                                label="Temperature Range"
                                type="number"
                                // @ts-ignore
                                error={!!errors.temperature}
                                // @ts-ignore
                                helperText={errors.temperature?.message}
                                onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                        )}
                    />
                </Stack>
            );

        case "door-lock":
            return (
                <Stack spacing={2}>
                    {commonFields}
                    <Controller
                        name="isOpen"
                        control={control}
                        render={({field}) => (
                            <FormControlLabel
                                control={<Checkbox {...field} checked={field.value}/>}
                                label="Open"
                            />
                        )}
                    />
                    <Controller
                        name="isLocked"
                        control={control}
                        render={({field}) => (
                            <FormControlLabel
                                control={<Checkbox {...field} checked={field.value}/>}
                                label="Locked"
                            />
                        )}
                    />
                </Stack>
            );

        case "audio":
            return (
                <Stack spacing={2}>
                    {commonFields}
                    <Controller
                        name="volume"
                        control={control}
                        render={({field}) => (
                            <TextField
                                {...field}
                                label="Volume"
                                type="number"
                                onChange={(e) => field.onChange(Number(e.target.value))}
                                // @ts-ignore
                                error={!!errors.volume}
                                // @ts-ignore
                                helperText={errors.volume?.message}
                            />
                        )}/>
                    <Controller
                        name="playlist.name"
                        control={control}
                        render={({field}) => (
                            <TextField
                                {...field}
                                value={field.value}
                                label="Playlist Name"
                                fullWidth
                                // @ts-ignore
                                error={!!errors.playlist?.name}
                                // @ts-ignore
                                helperText={errors.playlist?.name?.message}
                            />
                        )}
                    />
                </Stack>
            );

        default:
            return <Stack spacing={2}>{commonFields}</Stack>;
    }
}
