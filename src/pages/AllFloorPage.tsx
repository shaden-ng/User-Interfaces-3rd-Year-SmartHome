import {useAddFloor, useAllFloors} from "../hooks/useFloors.ts";
import {Link} from "react-router-dom";
import {FloorViewSmall} from "../components/Floor/FloorView/FloorViewSmall.tsx";
import {useState} from "react";
import AddFloorDialog, {type FloorFormValues} from "../components/Floor/AddFloorDialog.tsx";

function AllFloorPage() {
    const {floors, isLoading, error} = useAllFloors();
    const {isPending: isPendingAddFloor, isError: isErrorAddFloor, addNewFloor} = useAddFloor()
    const [isAddFloorDialogOpen, setAddFloorDialogOpen] = useState(false)

    if (isLoading || isPendingAddFloor) return <div>Loading floors...</div>;
    if (error || !floors || isErrorAddFloor) return <div>Floors not found</div>;


    function handleAddFloor(floor: FloorFormValues) {
        addNewFloor(floor)
        setAddFloorDialogOpen(false)
    }

    return (
        <div>
            <div style={{textAlign: "start"}}>
                <button onClick={() => setAddFloorDialogOpen(true)}>
                    Add New Floor
                </button>
            </div>
            <div>
                {[...floors].reverse().map(floor => (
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

export default AllFloorPage;