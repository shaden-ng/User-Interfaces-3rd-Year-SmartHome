import "./RoomViewBig.scss"
import {Box} from "@mui/material";
import type {Room} from "../../../model/room.ts";
import {ROOM_MAX_HEIGHT, ROOM_MAX_WIDTH} from "../../../services/utils/configuration.ts";
import React, {useState} from 'react';
import AddDomoticaDialog from "../../domotica/AddDomoticaDialog.tsx";
import type {DomoticaFormValues} from "../../../../validation/domoticaschema.ts";
import {useAddDomotica} from "../../../hooks/useDomoticas.ts";
import {SelectDomoticaTypeDialog} from "../../domotica/SelectDomoticaTypeDialog.tsx";

interface RoomProps {
    room: Room
}

export function RoomViewBig({room}: RoomProps) {
    const widthPercent = ((room.width / ROOM_MAX_WIDTH) * 100) * 10;
    const heightPercent = ((room.height / ROOM_MAX_HEIGHT) * 100) * 10;
    const [isSelectDomoticaTypeDialogOpen, setSelectDomoticaTypeDialogOpen] = useState(false);
    const {isPending: isPendingAddDomotica, isError: isErrorAddDomotica, addNewDomotica} = useAddDomotica()
    const [isAddDomoticaDialogOpen, setAddDomoticaDialogOpen] = useState(false);

    if (isPendingAddDomotica) return <div>Adding floor...</div>;
    if (isErrorAddDomotica) return <div>Error adding floor!</div>;

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        const x = event.clientX;
        const y = event.clientY;
        console.log(`Clicked at X: ${x}, Y: ${y}`);
        setSelectDomoticaTypeDialogOpen(true)
    };

    function handleAddDomotica(domotica: DomoticaFormValues) {
        addNewDomotica({...domotica, roomId: room.id})
        setAddDomoticaDialogOpen(false)
    }

    function handleSelectDomotica() {
        setSelectDomoticaTypeDialogOpen(false);
        setAddDomoticaDialogOpen(true);
    }

    return (
        <div>
            <h2 className={"room-name"}>{room.name}</h2>
            <Box
                className={"room-big"}
                style={{
                    width: widthPercent,
                    height: heightPercent,
                    maxWidth: "80vw", // for mobile
            }}
                onClick={handleClick}
            >
                {/*<div className={"room"}*/}
                {/*     style={{width: widthPercent, height: heightPercent, top: topPercent, left: leftPercent}}>*/}
                {/*</div>*/}
            </Box>

            <SelectDomoticaTypeDialog
                isOpen={isSelectDomoticaTypeDialogOpen}
                onSubmit={handleSelectDomotica}
                onClose={() => setSelectDomoticaTypeDialogOpen(false)}
            />

            <AddDomoticaDialog
                isOpen={isAddDomoticaDialogOpen}
                onAddDomotica={handleAddDomotica}
                onClose={() => setAddDomoticaDialogOpen(false)}>
            </AddDomoticaDialog>
        </div>
    )
}