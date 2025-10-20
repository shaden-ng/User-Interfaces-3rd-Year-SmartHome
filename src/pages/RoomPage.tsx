import {useNavigate, useParams} from "react-router";
import {Drawer, Button, Box, Skeleton, Alert} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import {Suspense, useState} from "react";
import {NavigateBackButton} from "../components/NavigateBackButton.tsx";
import {ErrorBoundary} from "react-error-boundary";
import {ROOM_MAX_HEIGHT, ROOM_MAX_WIDTH} from "../services/utils/configuration.ts";
import {RoomViewBig} from "../components/room/roomView/RoomViewBig.tsx";
import {useRemoveRoom, useRoom, useUpdateRoom} from "../hooks/useRooms.ts";
import type {RoomFormValues} from "../../validation/roomschema.ts";
import EditRoomDialog from "../components/room/EditRoomDialog.tsx";
import {DrawerContent} from "../components/DrawerContent.tsx";

export function RoomPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<RoomFallback/>}>
                <RoomPageContent/>
            </Suspense>
        </ErrorBoundary>
    )
}

function RoomPageContent() {
    const {floorsId, id} = useParams<{ floorsId: string; id: string }>();
    const {room} = useRoom(id!);
    const [open, setOpenMenu] = useState(false);
    const navigate = useNavigate();
    const {removeRoom} = useRemoveRoom();
    const [isEditRoomDialogOpen, setEditRoomDialogOpen] = useState(false)
    const {updateRoom} = useUpdateRoom();

    const toggleMenuDrawer = (newOpen: boolean) => () => {
        setOpenMenu(newOpen);
    };

    const handleDeleteRoom = () => {
        removeRoom(room.id);
        setOpenMenu(false);
        navigate(-1);
    };

    const openEditRoomDialog = () => {
        setOpenMenu(false);
        setEditRoomDialogOpen(true)
    };

    const handleEditRoom = (room: RoomFormValues) => {
        updateRoom({
            id: id!, data: {
                ...room,
                floorsId: floorsId!,
                width: room.width,
                height: room.height,
                x: room.x,
                y: room.y
            },
        });
        setEditRoomDialogOpen(false)
        navigate(-1);
    }

    function openAddSmartDeviceDialog() {
        // todo
    }

    return (
        <div style={{marginTop: "5rem"}}>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
            }}>
                <NavigateBackButton/>
                <Button
                    onClick={toggleMenuDrawer(true)}
                    className={"menu-buttons"}
                    sx={{
                        border: "3px solid #007bff"
                    }}>
                    <MenuIcon/>
                </Button>
            </div>
            <RoomViewBig room={room}></RoomViewBig>
            <Drawer open={open} onClose={toggleMenuDrawer(false)} anchor="right">
                <DrawerContent
                    onclick={toggleMenuDrawer(false)}
                    openAddDialog={undefined}
                    openEditDialog={openEditRoomDialog}
                    handleDelete={handleDeleteRoom}
                >
                </DrawerContent>
            </Drawer>

            <EditRoomDialog
                room={room}
                isOpen={isEditRoomDialogOpen}
                onEditRoom={handleEditRoom}
                onClose={() => setEditRoomDialogOpen(false)}>
            </EditRoomDialog>

        </div>
    )
}

function RoomFallback() {
    return (
        <Box mt={5} justifyItems="center">
            <Skeleton variant={"text"} width={150} height={75}></Skeleton>
            <Skeleton variant="rectangular" width={ROOM_MAX_WIDTH} height={ROOM_MAX_HEIGHT}/>
        </Box>
    )
}

function ErrorFallback() {
    return (
        <div className={"error-page"}>
            <Box display="flex" justifyContent="center">
                <Alert severity="error" sx={{maxWidth: 720, mt: 40}}>
                    <strong>Couldn’t load Room.</strong><br/>
                </Alert>
            </Box>
        </div>
    )
}


export default RoomPage;