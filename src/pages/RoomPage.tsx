import {useNavigate, useParams} from "react-router";
import {Drawer, Button, Box, Stack, Skeleton, Alert} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import {Suspense, useState} from "react";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import {NavigateBackButton} from "../components/NavigateBackButton.tsx";
import {ErrorBoundary} from "react-error-boundary";
import {ROOM_MAX_HEIGHT, ROOM_MAX_WIDTH} from "../services/utils/configuration.ts";
import AddIcon from '@mui/icons-material/Add';
import {RoomViewBig} from "../components/room/roomView/RoomViewBig.tsx";
import {useRemoveRoom, useRoom} from "../hooks/useRooms.ts";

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
    const {id} = useParams<{ id: string }>()
    const {room} = useRoom(id!);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const {removeRoom} = useRemoveRoom();

    const toggleDrawer = (newOpen: boolean) => () => {
        setOpen(newOpen);
    };

    const handleDeleteRoom = () => {
        removeRoom(room.id);
        setOpen(false);
        navigate(-1);
    };

    const DrawerContent = (
        <Box sx={{width: 150, padding: 2}}>
            <Stack spacing={2}> {/* spacing adds vertical gap */}
                <Box sx={{display: "flex", justifyContent: "flex-end"}}>
                    <Button onClick={toggleDrawer(false)}>
                        <MenuIcon/>
                    </Button>
                </Box>
                <Button variant="outlined" color="secondary" /*onClick={openAddRoomDialog}*/>
                    <AddIcon/>
                </Button>
                <Button variant="outlined" color="primary" /*onClick={openEditFloorDialog}*/>
                    <EditIcon/>
                </Button>
                <Button variant="contained" color="error" onClick={handleDeleteRoom}>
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
            <RoomViewBig room={room}></RoomViewBig>
            <Drawer open={open} onClose={toggleDrawer(false)} anchor="right">
                {DrawerContent}
            </Drawer>
        </div>
    )
}

function RoomFallback() {
    return (
        <Box mt={10}>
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