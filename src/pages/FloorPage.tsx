import {FloorViewBig} from "../components/floor/floorView/FloorViewBig.tsx";
import {useFloor, useRemoveFloor, useUpdateFloor} from "../hooks/useFloors.ts";
import {useNavigate, useParams} from "react-router";
import {Drawer, Button, Box, Skeleton, Alert} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import {Suspense, useState} from "react";
import {NavigateBackButton} from "../components/NavigateBackButton.tsx";
import EditFloorDialog from "../components/floor/EditFloorDialog.tsx";
import type {FloorFormValues} from "../../validation/floorschema.ts";
import {ErrorBoundary} from "react-error-boundary";
import {FLOOR_MAX_HEIGHT, FLOOR_MAX_WIDTH} from "../services/utils/configuration.ts";
import AddRoomDialog from "../components/room/AddRoomDialog.tsx";
import type {RoomFormValues} from "../../validation/roomschema.ts";
import {useAddRoom} from "../hooks/useRooms.ts";
import {DrawerContent} from "../components/DrawerContent.tsx";

export function FloorPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<FloorFallback/>}>
                <FloorPageContent/>
            </Suspense>
        </ErrorBoundary>
    )
}

function FloorPageContent() {
    const {id} = useParams<{ id: string }>()
    const {floor} = useFloor(id!);
    const {removeFloor} = useRemoveFloor();
    const {updateFloor} = useUpdateFloor();
    const [open, setOpenMenu] = useState(false);
    const navigate = useNavigate();
    const [isEditFloorDialogOpen, setEditFloorDialogOpen] = useState(false)
    const {addNewRoom} = useAddRoom(floor.id);
    const [isAddRoomDialogOpen, setAddRoomDialogOpen] = useState(false);

    const toggleMenuDrawer = (newOpen: boolean) => () => {
        setOpenMenu(newOpen);
    };

    const handleDeleteFloor = () => {
        removeFloor(floor.id);
        setOpenMenu(false);
        navigate(-1); // redirect to previous page
    };

    const openEditFloorDialog = () => {
        setOpenMenu(false);
        setEditFloorDialogOpen(true)
    };

    const openAddRoomDialog = () => {
        setOpenMenu(false);
        setAddRoomDialogOpen(true)
    };

    const handleEditFloor = (updatedFloor: FloorFormValues) => {
        updateFloor({id: id!, data: updatedFloor,});
        setEditFloorDialogOpen(false)
    }


    function handleAddRoom(room: RoomFormValues) {
        addNewRoom({floorsId: floor.id, ...room})
        setAddRoomDialogOpen(false)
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
                    }}
                >
                    <MenuIcon/>
                </Button>
            </div>
            <FloorViewBig floor={floor}></FloorViewBig>

            <Drawer open={open} onClose={toggleMenuDrawer(false)} anchor="right">
                <DrawerContent
                    onclick={toggleMenuDrawer(false)}
                    openAddDialog={openAddRoomDialog}
                    openEditDialog={openEditFloorDialog}
                    handleDelete={handleDeleteFloor}
                >
                </DrawerContent>
            </Drawer>

            <EditFloorDialog
                floor={floor}
                isOpen={isEditFloorDialogOpen}
                onEditFloor={handleEditFloor}
                onClose={() => setEditFloorDialogOpen(false)}>
            </EditFloorDialog>

            <AddRoomDialog
                isOpen={isAddRoomDialogOpen}
                onAddRoom={handleAddRoom}
                onClose={() => setAddRoomDialogOpen(false)}>
            </AddRoomDialog>
        </div>
    )
}

function FloorFallback() {
    return (
        <Box mt={5} justifyItems="center">
            <Skeleton variant={"text"} width={150} height={75}></Skeleton>
            <Skeleton variant="rectangular" width={FLOOR_MAX_WIDTH} height={FLOOR_MAX_HEIGHT}/>
        </Box>
    )
}

function ErrorFallback() {
    return (
        <div className={"error-page"}>
            <Box display="flex" justifyContent="center">
                <Alert severity="error" sx={{maxWidth: 720, mt: 40}}>
                    <strong>Couldn’t load floor.</strong><br/>
                </Alert>
            </Box>
        </div>
    )
}


export default FloorPage;