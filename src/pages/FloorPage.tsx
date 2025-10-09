import {FloorView} from "../components/FloorView.tsx";
import {useFloors} from "../hooks/useFloors.ts";
import {useParams} from "react-router";

function FloorPage() {
    const {id} = useParams<{ id: string }>()
    const floor = useFloors(id!);

    return (
        <div>
            <FloorView floor={floor}></FloorView>
        </div>
    )
}

export default FloorPage;