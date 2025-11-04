import "./RoomViewBig.scss"
import {Box} from "@mui/material";
import type {Room} from "../../../model/room.ts";
import {ROOM_MAX_HEIGHT, ROOM_MAX_WIDTH} from "../../../services/utils/configuration.ts";
import React, {useState} from 'react';
import AddDomoticaDialog from "../../domotica/AddDomoticaDialog.tsx";
import type {DomoticaFormValues} from "../../../../validation/domoticaschema.ts";
import {
    useAddDomotica,
    useGetDomoticaByRoomIdAndPosition,
    useGetDomoticasByRoomsId, useUpdateDomotica
} from "../../../hooks/useDomoticas.ts";
import {SelectDomoticaTypeDialog} from "../../domotica/SelectDomoticaTypeDialog.tsx";
import {DomoticaIcon} from "../../domotica/domoticaView/DomoticaView.tsx";
import EditDomoticaDialog from "../../domotica/EditDomoticaDialog.tsx";

interface RoomProps {
    room: Room
}

export function RoomViewBig({room}: RoomProps) {
    const widthPercent = ((room.width / ROOM_MAX_WIDTH) * 100) * 10;
    const heightPercent = ((room.height / ROOM_MAX_HEIGHT) * 100) * 10;

    //adding domotica
    const [isSelectDomoticaTypeDialogOpen, setSelectDomoticaTypeDialogOpen] = useState(false);
    const {isPending: isPendingAddDomotica, isError: isErrorAddDomotica, addNewDomotica} = useAddDomotica(room.id)
    const [isAddDomoticaDialogOpen, setAddDomoticaDialogOpen] = useState(false);
    const [selectedType, setSelectedType] = useState<DomoticaFormValues["type"]>("light-switch");
    const [clickXPercent, setClickXPercent] = useState(0);
    const [clickYPercent, setClickYPercent] = useState(0);

    //showing domoticas
    const {domoticas} = useGetDomoticasByRoomsId(room.id);

    //editing domoticas
    const [isEditDomoticaDialogOpen, setEditDomoticaDialogOpen] = useState(false)
    const [selectedDomoticaPosition, setSelectedDomoticaPosition] = useState<{ x: number; y: number } | null>(null);
    const {selectedDomotica} = useGetDomoticaByRoomIdAndPosition(room.id, selectedDomoticaPosition?.x ?? 0, selectedDomoticaPosition?.y ?? 0);
    const {updateDomotica} = useUpdateDomotica();

    if (isPendingAddDomotica) return <div>Adding domotica...</div>;
    if (isErrorAddDomotica) return <div>Error adding domotica!</div>;

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        console.log("selectedDomotica", selectedDomotica);

        const rect = event.currentTarget.getBoundingClientRect();
        const xPercent = ((event.clientX - rect.left) / rect.width) * 100;
        const yPercent = ((event.clientY - rect.top) / rect.height) * 100;

        const threshold = 5;
        const clickedDomotica = domoticas.find((d) => {
            const dx = Math.abs(d.x - xPercent);
            const dy = Math.abs(d.y - yPercent);
            return dx < threshold && dy < threshold;
        });

        if (clickedDomotica) {
            setSelectedDomoticaPosition({x: clickedDomotica.x, y: clickedDomotica.y});
            setEditDomoticaDialogOpen(true);
            return;
        }

        setClickXPercent(xPercent);
        setClickYPercent(yPercent);
        setSelectDomoticaTypeDialogOpen(true);
    };

    function handleAddDomotica(domotica: DomoticaFormValues) {
        addNewDomotica({...domotica, roomsId: room.id, x: clickXPercent, y: clickYPercent})
        setAddDomoticaDialogOpen(false)
    }

    function handleSelectDomotica(type: DomoticaFormValues["type"]) {
        setSelectedType(type);
        setSelectDomoticaTypeDialogOpen(false);
        setAddDomoticaDialogOpen(true);
    }

    const handleEditDomotica = (updatedDomotica: DomoticaFormValues) => {
        updateDomotica({id: selectedDomotica!.id, data: updatedDomotica});
        setEditDomoticaDialogOpen(false)
    }

    return (
        <div>
            <h2 className={"room-name-big"}>{room.name}</h2>
            <Box
                className={"room-big"}
                style={{
                    width: widthPercent,
                    height: heightPercent,
                    maxWidth: "80vw",
                    position: "relative",
                }}
                onClick={handleClick}
            >
                {/* Render domoticas inside the room */}
                {domoticas.map((domotica) => (
                    <DomoticaIcon key={domotica.id} domotica={domotica}/>
                ))}
            </Box>

            <SelectDomoticaTypeDialog
                isOpen={isSelectDomoticaTypeDialogOpen}
                onSubmit={handleSelectDomotica}
                onClose={() => setSelectDomoticaTypeDialogOpen(false)}
            />

            <AddDomoticaDialog
                isOpen={isAddDomoticaDialogOpen}
                onAddDomotica={handleAddDomotica}
                onClose={() => setAddDomoticaDialogOpen(false)}
                type={selectedType}
                roomId={room.id}
            ></AddDomoticaDialog>

            {selectedDomotica && (
                <EditDomoticaDialog
                    domotica={selectedDomotica}
                    isOpen={isEditDomoticaDialogOpen}
                    onEditRoom={handleEditDomotica}
                    onClose={() => setEditDomoticaDialogOpen(false)}
                />
            )}
        </div>
    )
}