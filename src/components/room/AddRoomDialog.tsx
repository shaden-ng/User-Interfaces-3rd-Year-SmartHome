import type {RoomFormValues} from "../../../validation/roomschema.ts";
import {BaseRoomDialog} from "./BaseRoomDialog.tsx";
import {ROOM_DEFAULTS} from "../../services/utils/configuration.ts";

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
            defaultValues={ROOM_DEFAULTS}
            submitLabel="Create Room"
        />
    )
}

export default AddRoomDialog
