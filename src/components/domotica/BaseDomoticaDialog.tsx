import {domoticaControlSchema, type DomoticaFormValues} from "../../../validation/domoticaschema.ts";
import {FormProvider, type SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Button, Dialog, DialogActions, DialogContent} from "@mui/material";
import {DomoticaFormFields} from "./DomoticaFormFields.tsx";
import type {DomoticaType} from "../../model/baseControl.ts";
import {useEffect} from "react";

interface BaseDomoticaDialogProps {
    isOpen: boolean
    onSubmit: SubmitHandler<DomoticaFormValues>;
    onClose: () => void
    defaultValues: DomoticaFormValues
    type: DomoticaType
    submitLabel: string
}

export function BaseDomoticaDialog({
                                       isOpen,
                                       onSubmit,
                                       onClose,
                                       defaultValues,
                                       type,
                                       submitLabel
                                   }: BaseDomoticaDialogProps) {
    const methods = useForm<DomoticaFormValues>({
        resolver: zodResolver(domoticaControlSchema),
        defaultValues,
    })

    const {handleSubmit, formState: {isSubmitting}, reset} = methods;

    // reset form values when type changes
    useEffect(() => {
        if (isOpen) {
            reset(defaultValues);
        }
    }, [isOpen, type, reset, defaultValues]);

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <DialogContent>
                        <DomoticaFormFields type={type} key={type}/>
                    </DialogContent>
                    <DialogActions>
                        <Button
                            variant="contained"
                            color="primary"
                            type="submit"
                            disabled={isSubmitting}
                        >
                            {submitLabel}
                        </Button>
                        <Button
                            onClick={onClose}
                            variant="outlined"
                            color="secondary"
                            type="reset"
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>
                    </DialogActions>
                </form>
            </FormProvider>
        </Dialog>
    )
}
