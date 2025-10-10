import {useAddFloor, useAllFloors} from "../hooks/useFloors.ts";
import {Link} from "react-router-dom";
import {FloorViewSmall} from "../components/FloorViewSmall.tsx";

function AllFloorsPage() {
    const {floors, isLoading, error} = useAllFloors();
    const {isPending: isPendingAddFloor, isError: isErrorAddFloor, addNewFloor} = useAddFloor()

    if (isLoading || isPendingAddFloor) return <div>Loading floors...</div>;
    if (error || !floors || isErrorAddFloor) return <div>Floors not found</div>;

    function handleAddFloor(floor: FloorFormValues) {
        addNewFloor({
            ...floor,
            name: floor.name,
            width: floor.width,
            height: floor.height,
            x: floor.x,
            y: floor.y,
            description: floor.description,
        })
        setAddFloorDialogOpen(false)
    }

    return (
        <div>
            <button>
                Add New Floor
            </button>
            <div>
                {floors.map(floor => (
                    <Link to={`/floors/${floor.id}`} key={floor.id}>
                        <FloorViewSmall floor={floor}/>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default AllFloorsPage;