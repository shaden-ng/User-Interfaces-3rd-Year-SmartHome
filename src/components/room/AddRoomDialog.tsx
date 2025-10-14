import type {RoomFormValues} from "../../../validation/roomschema.ts";
import {BaseRoomDialog} from "./BaseRoomDialog.tsx";

const DEFAULTS = {
    name: "New Room",
    width: 300,
    height: 300,
    x: 2.5,
    y: 2.5,
    description: ""
}


interface RoomDialogProps {
    isOpen: boolean;
    onAddRoom: (values: RoomFormValues) => void;
    onClose: () => void;
}

function AddRoomDialog({isOpen, onAddRoom, onClose}: RoomDialogProps) {
    return (
        <BaseRoomDialog
            isOpen={isOpen}
            onSubmit={onAddRoom}
            onClose={onClose}
            defaultValues={DEFAULTS}
            submitLabel="Create Room"
        />
    )
}

export default AddRoomDialog
