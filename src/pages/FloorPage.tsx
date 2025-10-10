import {FloorViewBig} from "../components/FloorViewBig.tsx";
import {useFloor} from "../hooks/useFloors.ts";
import {useParams} from "react-router";

function FloorPage() {
    const {id} = useParams<{ id: string }>()
    const {floor, isLoading, error} = useFloor(id!);

    if (isLoading) return <div>Loading floor...</div>;
    if (error || ! floor) return <div>Floor not found</div>;

    return (
        <div>
            <FloorViewBig floor={floor}></FloorViewBig>
        </div>
    )
}

export default FloorPage;