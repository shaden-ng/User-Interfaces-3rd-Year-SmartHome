import { Button, Dialog, DialogActions, DialogContent } from "@mui/material"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FloorFormFields } from "./FloorFormFields.tsx"
import {type FloorFormValues, floorSchema} from "../../../validation/floorschema.ts";

interface BaseFloorDialogProps {
    isOpen: boolean
    onSubmit: (values: FloorFormValues) => void
    onClose: () => void
    defaultValues: FloorFormValues
    submitLabel: string
}

export function BaseFloorDialog({
                                    isOpen,
                                    onSubmit,
                                    onClose,
                                    defaultValues,
                                    submitLabel,
                                }: BaseFloorDialogProps) {
    const methods = useForm<FloorFormValues>({
        resolver: zodResolver(floorSchema),
        defaultValues,
    })

    const { handleSubmit, formState: { isSubmitting } } = methods

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <DialogContent>
                        <FloorFormFields />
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
                            variant="contained"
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
