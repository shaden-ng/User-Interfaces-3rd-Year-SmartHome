import {FloorViewBig} from "../components/floor/floorView/FloorViewBig.tsx";
import {useFloor, useRemoveFloor, useUpdateFloor} from "../hooks/useFloors.ts";
import {useNavigate, useParams} from "react-router";
import {Drawer, Button, Box, Stack, Skeleton, Alert} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import {Suspense, useState} from "react";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import {NavigateBackButton} from "../components/NavigateBackButton.tsx";
import EditFloorDialog from "../components/floor/EditFloorDialog.tsx";
import type {FloorFormValues} from "../../validation/floorschema.ts";
import {ErrorBoundary} from "react-error-boundary";
import {FLOOR_MAX_HEIGHT, FLOOR_MAX_WIDTH} from "../services/utils/configuration.ts";
import AddIcon from '@mui/icons-material/Add';
import AddRoomDialog from "../components/room/AddRoomDialog.tsx";
import type {RoomFormValues} from "../../validation/roomschema.ts";
import {useAddRoom} from "../hooks/useRooms.ts";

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
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const [isEditFloorDialogOpen, setEditFloorDialogOpen] = useState(false)
    const {addNewRoom} = useAddRoom(floor.id);
    const [isAddRoomDialogOpen, setAddRoomDialogOpen] = useState(false);

    const toggleDrawer = (newOpen: boolean) => () => {
        setOpen(newOpen);
    };

    const handleDeleteFloor = () => {
        removeFloor(floor.id);
        setOpen(false);
        navigate(-1); // redirect to previous page
    };

    const openEditFloorDialog = () => {
        setOpen(false);
        setEditFloorDialogOpen(true)
    };

    const openAddRoomDialog = () => {
        setOpen(false);
        setAddRoomDialogOpen(true)
    };

    const handleEditFloor = (floor: FloorFormValues) => {
        updateFloor({id: id!, data: floor});
        setEditFloorDialogOpen(false)
    }


    function handleAddRoom(room: RoomFormValues) {
        addNewRoom({floorsId: floor.id, ...room})
        setAddRoomDialogOpen(false)
    }

    const DrawerContent = (
        <Box sx={{width: 150, padding: 2}}>
            <Stack spacing={2}> {/* spacing adds vertical gap */}
                <Box sx={{display: "flex", justifyContent: "flex-end"}}>
                    <Button onClick={toggleDrawer(false)}>
                        <MenuIcon/>
                    </Button>
                </Box>
                <Button variant="outlined" color="secondary" onClick={openAddRoomDialog}>
                    <AddIcon/>
                </Button>
                <Button variant="outlined" color="primary" onClick={openEditFloorDialog}>
                    <EditIcon/>
                </Button>
                <Button variant="contained" color="error" onClick={handleDeleteFloor}>
                    <DeleteIcon/>
                </Button>
            </Stack>
        </Box>
    );

    return (
        <div>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
            }}>
                <NavigateBackButton/>
                <Button onClick={toggleDrawer(true)}>
                    <MenuIcon/>
                </Button>
            </div>
            <FloorViewBig floor={floor}></FloorViewBig>

            <Drawer open={open} onClose={toggleDrawer(false)} anchor="right">
                {DrawerContent}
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