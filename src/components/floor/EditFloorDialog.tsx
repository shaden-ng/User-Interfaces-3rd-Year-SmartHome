import type {Floor} from "../../model/floor.ts";
import {BaseFloorDialog} from "./BaseFloorDialog.tsx";
import type {FloorFormValues} from "../../../validation/floorschema.ts";

interface FloorDialogProps {
    floor: Floor;
    isOpen: boolean;
    onEditFloor: (values: FloorFormValues) => void;
    onClose: () => void;
}

function EditFloorDialog({floor, isOpen, onEditFloor, onClose}: FloorDialogProps) {
    const floorValues = {
        name: floor.name,
        width: floor.width,
        height: floor.height,
        x: floor.x,
        y: floor.y,
        description: floor.description,
    }

    return (
        <BaseFloorDialog
            isOpen={isOpen}
            onSubmit={onEditFloor}
            onClose={onClose}
            defaultValues={floorValues}
            submitLabel="Update Floor"
        />
    )
}

export default EditFloorDialog
