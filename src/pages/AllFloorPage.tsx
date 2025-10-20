import {useAddFloor, useAllFloors} from "../hooks/useFloors.ts";
import {ErrorBoundary} from "react-error-boundary"
import {Link} from "react-router-dom";
import {FloorViewSmall} from "../components/floor/floorView/FloorViewSmall.tsx";
import {Suspense, useState} from "react";
import type {FloorFormValues} from "../../validation/floorschema.ts";
import AddFloorDialog from "../components/floor/AddFloorDialog.tsx";
import {Alert, Box, Skeleton, Button} from "@mui/material";

export function AllFloorPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<FloorsFallback/>}>
                <AllFloorPageContent/>
            </Suspense>
        </ErrorBoundary>
    )
}


function AllFloorPageContent() {
    const {floors} = useAllFloors();
    const {isPending: isPendingAddFloor, isError: isErrorAddFloor, addNewFloor} = useAddFloor()
    const [isAddFloorDialogOpen, setAddFloorDialogOpen] = useState(false)

    if (isPendingAddFloor) return <div>Adding floor...</div>;
    if (isErrorAddFloor) return <div>Error adding floor!</div>;


    function handleAddFloor(floor: FloorFormValues) {
        addNewFloor(floor)
        setAddFloorDialogOpen(false)
    }

    return (
        <div>
            <div style={{textAlign: "start"}}>
                <Button variant={"outlined"} onClick={() => setAddFloorDialogOpen(true)}>
                    Add Floor
                </Button>
            </div>
            <div>
                {[...floors]/* todo .reverse()*/.map(floor => (
                    <Link to={`/floors/${floor.id}`} key={floor.id}>
                        <FloorViewSmall floor={floor}/>
                    </Link>
                ))}
            </div>

            <AddFloorDialog
                isOpen={isAddFloorDialogOpen}
                onAddFloor={handleAddFloor}
                onClose={() => setAddFloorDialogOpen(false)}>
            </AddFloorDialog>
        </div>
    )
}

function FloorsFallback() {
    return (
        <Box display="flex" flexDirection="column" gap={2} justifyContent="center" flexWrap="wrap" sx={{minHeight: 250}}>
            {Array.from({length: 3}).map((_, i) => (
                <Box key={i} sx={{width: 260}}>
                    <Skeleton variant="rounded" width={260} height={80}/>
                </Box>
            ))}
        </Box>
    )
}

function ErrorFallback() {
    return (
        <div className={"error-page"}>
            <Box display="flex" justifyContent="center">
                <Alert severity="error" sx={{maxWidth: 720, mt: 40}}>
                    <strong>Couldn’t load floors.</strong><br/>
                </Alert>
            </Box>
        </div>
    )
}

export default AllFloorPage;