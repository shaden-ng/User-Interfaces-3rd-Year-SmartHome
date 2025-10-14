import type {FloorFormValues} from "../../../validation/floorschema.ts";
import {BaseFloorDialog} from "./BaseFloorDialog.tsx";

const DEFAULTS = {
    name: "New Floor",
    width: 300,
    height: 300,
    x: 2.5,
    y: 2.5,
    description: ""
}


interface FloorDialogProps {
    isOpen: boolean;
    onAddFloor: (values: FloorFormValues) => void;
    onClose: () => void;
}

function AddFloorDialog({isOpen, onAddFloor, onClose}: FloorDialogProps) {
    return (
        <BaseFloorDialog
            isOpen={isOpen}
            onSubmit={onAddFloor}
            onClose={onClose}
            defaultValues={DEFAULTS}
            submitLabel="Create Floor"
        />
    )
}

export default AddFloorDialog
