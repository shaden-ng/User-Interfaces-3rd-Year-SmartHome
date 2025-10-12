import {FloorViewBig} from "../components/FloorViewBig.tsx";
import {useFloor, useRemoveFloor} from "../hooks/useFloors.ts";
import {useNavigate, useParams} from "react-router";
import {Drawer, Button, Box} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import {useState} from "react";


function FloorPage() {
    const {id} = useParams<{ id: string }>()
    const {floor, isLoading, error} = useFloor(id!);
    const {removeFloor} = useRemoveFloor();
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    if (isLoading) return <div>Loading floor...</div>;
    if (error || !floor) return <div>Floor not found</div>;

    const toggleDrawer = (newOpen: boolean) => () => {
        setOpen(newOpen);
    };

    const handleDelete = () => {
        removeFloor(floor.id);
        setOpen(false);
        navigate(-1); // redirect to previous page
    };

    const DrawerContent = (
        <Box sx={{width: 250, padding: 2}}>
            <Button variant="contained" color="error" fullWidth onClick={handleDelete}>
                Delete Floor
            </Button>
        </Box>
    );

    return (
        <div>
            <Button onClick={toggleDrawer(true)}
                    style={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        minWidth: "auto",
                        padding: 4,
                    }}>
                <MenuIcon/>
            </Button>

            <FloorViewBig floor={floor}></FloorViewBig>

            <Drawer open={open} onClose={toggleDrawer(false)} anchor="right">
                {DrawerContent}
            </Drawer>
        </div>
    )
}

export default FloorPage;