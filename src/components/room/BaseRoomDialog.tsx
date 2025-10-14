import { Button, Dialog, DialogActions, DialogContent } from "@mui/material"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {type RoomFormValues, roomSchema} from "../../../validation/roomschema.ts";
import {RoomFormFields} from "./RoomFormFields.tsx";

interface BaseFloorDialogProps {
    isOpen: boolean
    onSubmit: (values: RoomFormValues) => void
    onClose: () => void
    defaultValues: RoomFormValues
    submitLabel: string
}

export function BaseRoomDialog({
                                    isOpen,
                                    onSubmit,
                                    onClose,
                                    defaultValues,
                                    submitLabel,
                                }: BaseFloorDialogProps) {
    const methods = useForm<RoomFormValues>({
        resolver: zodResolver(roomSchema),
        defaultValues,
    })

    const { handleSubmit, formState: { isSubmitting } } = methods

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <DialogContent>
                        <RoomFormFields/>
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
