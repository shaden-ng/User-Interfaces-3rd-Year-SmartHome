import type {FloorFormValues} from "../../../validation/floorschema.ts";
import {BaseFloorDialog} from "./BaseFloorDialog.tsx";
import {FLOOR_DEFAULTS} from "../../services/utils/configuration.ts";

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
            defaultValues={FLOOR_DEFAULTS}
            submitLabel="Create Floor"
        />
    )
}

export default AddFloorDialog
