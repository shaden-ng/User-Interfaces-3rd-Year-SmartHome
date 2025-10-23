import {domoticaControlSchema, type DomoticaFormValues} from "../../../validation/domoticaschema.ts";
import {FormProvider, type SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Button, Dialog, DialogActions, DialogContent} from "@mui/material";
import {DomoticaFormFields} from "./DomoticaFormFields.tsx";

interface BaseDomoticaDialogProps {
    isOpen: boolean
    onSubmit: SubmitHandler<DomoticaFormValues>;
    onClose: () => void
    defaultValues: DomoticaFormValues
    submitLabel: string
}

export function BaseDomoticaDialog({
                                   isOpen,
                                   onSubmit,
                                   onClose,
                                   defaultValues,
                                   submitLabel,
                               }: BaseDomoticaDialogProps) {
    const methods = useForm<DomoticaFormValues>({
        resolver: zodResolver(domoticaControlSchema),
        defaultValues,
    })

    const { handleSubmit, formState: { isSubmitting } } = methods

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <DialogContent>
                        {/*<RoomFormFields/>*/}
                        <DomoticaFormFields/>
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
