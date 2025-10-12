import {Button, Dialog, DialogActions, DialogContent} from "@mui/material"
import {FormProvider, useForm} from "react-hook-form"
import {zodResolver} from "@hookform/resolvers/zod"
import {z} from "zod";
import {FloorFormFields} from "./FloorFormFields.tsx";

const MIN_NAME_LENGTH = 2
const MAX_NAME_LENGTH = 20
const MAX_DESCRIPTION_LENGTH = 200

const DEFAULTS = {
    name: "New Floor",
    width: 300,
    height: 300,
    x: 2.5,
    y: 2.5,
    description: ""
}

const floorSchema = z.object({
    name: z
        .string()
        .min(MIN_NAME_LENGTH, `Min ${MIN_NAME_LENGTH} characters`)
        .max(MAX_NAME_LENGTH, `Max ${MAX_NAME_LENGTH} characters`),
    width: z.number().min(1, "Amount must be at least 1"),
    height: z.number().min(1, "Amount must be at least 1"),
    x: z.number().min(1, "Amount must be at least 1"),
    y: z.number().min(1, "Amount must be at least 1"),
    description: z
        .string()
        .max(MAX_DESCRIPTION_LENGTH, `Max ${MAX_DESCRIPTION_LENGTH} characters`)
        .default(""),
})

export type FloorFormValues = z.infer<typeof floorSchema>;

interface FloorDialogProps {
    isOpen: boolean;
    onAddFloor: (values: FloorFormValues) => void;
    onClose: () => void;
}

function AddFloorDialog({isOpen, onAddFloor, onClose}: FloorDialogProps) {
    const methods = useForm({
        resolver: zodResolver(floorSchema),
        defaultValues: DEFAULTS
    })

    const {
        handleSubmit,
        formState: {isSubmitting},
    } = methods

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <FormProvider {...methods} >
                <form onSubmit={handleSubmit(onAddFloor)} noValidate>
                    <DialogContent>
                        <FloorFormFields/>
                    </DialogContent>
                    <DialogActions>
                        <Button
                            variant="contained"
                            color="primary"
                            type="submit"
                            disabled={isSubmitting}
                        >
                            Create Floor
                        </Button>

                        <Button onClick={onClose}
                                variant="contained"
                                color="secondary"
                                type="reset"
                                disabled={isSubmitting}>
                            Cancel
                        </Button>
                    </DialogActions>
                </form>
            </FormProvider>
        </Dialog>
    )
}

export default AddFloorDialog
