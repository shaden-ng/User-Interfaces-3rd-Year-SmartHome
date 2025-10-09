import {FloorView} from "../components/FloorView.tsx";
import {useFloors} from "../hooks/useFloors.ts";
import {useParams} from "react-router";

function FloorPage() {
    const {id} = useParams<{ id: string }>()
    const {floor, isLoading, error} = useFloors(id!);

    if (isLoading) return <div>Loading floor...</div>;
    if (error || ! floor) return <div>Floor not found</div>;

    return (
        <div>
            <FloorView floor={floor}></FloorView>
        </div>
    )
}

export default FloorPage;