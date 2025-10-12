import {FloorViewBig} from "../components/Floor/FloorView/FloorViewBig.tsx";
import {useFloor, useRemoveFloor, useUpdateFloor} from "../hooks/useFloors.ts";
import {useNavigate, useParams} from "react-router";
import {Drawer, Button, Box, Stack} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import {useState} from "react";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import {type FloorFormValues} from "../components/Floor/AddFloorDialog.tsx";
import { NavigateBackButton } from "../components/NavigateBackButton.tsx";
import EditFloorDialog from "../components/Floor/EditFloorDialog.tsx";

function FloorPage() {
    const {id} = useParams<{ id: string }>()
    const {floor, isLoading, error} = useFloor(id!);
    const {removeFloor} = useRemoveFloor();
    const {updateFloor} = useUpdateFloor();
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const [isEditFloorDialogOpen, setEditFloorDialogOpen] = useState(false)

    if (isLoading) return <div>Loading floor...</div>;
    if (error || !floor) return <div>Floor not found</div>;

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

    const handleEditFloor = (floor: FloorFormValues) => {
        updateFloor({ id: id!, data: floor });
        setEditFloorDialogOpen(false)
    }

    const DrawerContent = (
        <Box sx={{width: 150, padding: 2}}>
            <Stack spacing={2}> {/* spacing adds vertical gap */}
                <Box sx={{display: "flex", justifyContent: "flex-end"}}>
                    <Button onClick={toggleDrawer(false)}>
                        <MenuIcon/>
                    </Button>
                </Box>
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
            <Stack sx={{
                display: "flex",
                justifyContent: "space-between",
            }}>
                <NavigateBackButton/>
                <Button onClick={toggleDrawer(true)}
                        style={{
                            position: "absolute",
                            top: "1rem",
                            right: "1rem",
                            minWidth: "auto",
                            padding: 4,
                        }}>
                    <MenuIcon/>
                </Button>
            </Stack>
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
        </div>
    )
}

export default FloorPage;