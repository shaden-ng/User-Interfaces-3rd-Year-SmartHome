import type {Room} from "../../model/room.ts";
import type {RoomFormValues} from "../../../validation/roomschema.ts";
import {BaseRoomDialog} from "./BaseRoomDialog.tsx";

interface RoomDialogProps {
    room: Room;
    isOpen: boolean;
    onEditRoom: (values: RoomFormValues) => void;
    onClose: () => void;
}

function EditRoomDialog({room, isOpen, onEditRoom, onClose}: RoomDialogProps) {
    const roomValues = {
        name: room.name,
        width: room.width,
        height: room.height,
        x: room.x,
        y: room.y,
        description: room.description,
    }

    return (
        <BaseRoomDialog
            isOpen={isOpen}
            onSubmit={onEditRoom}
            onClose={onClose}
            defaultValues={roomValues}
            submitLabel="Update Room"
        />
    )
}

export default EditRoomDialog
