import {Box, Button, Stack} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

interface DrawerContentProps {
    onclick: () => void;
    openAddDialog?: () => void;
    openEditDialog: () => void;
    handleDelete: () => void;
}

export function DrawerContent({onclick, openAddDialog, openEditDialog, handleDelete}: DrawerContentProps) {
    return (
        <Box sx={{width: 150, padding: 2}}>
            <Stack spacing={2}> {/* spacing adds vertical gap */}
                <Box sx={{display: "flex", justifyContent: "flex-end"}}>
                    <Button
                        onClick={onclick}
                        className={"menu-buttons"}
                        sx={{
                            border: "3px solid #007bff"
                        }}
                    >
                        <MenuIcon/>
                    </Button>
                </Box>
                {openAddDialog && (
                    <Button className={"menu-buttons secondary"} onClick={openAddDialog}>
                        <AddIcon/>
                    </Button>
                )}
                <Button
                    className={"menu-buttons secondary"} onClick={openEditDialog}
                >
                    <EditIcon/>
                </Button>
                <Button
                    className={"menu-buttons danger"}
                    onClick={handleDelete}
                >
                    <DeleteIcon/>
                </Button>
            </Stack>
        </Box>
    );
}