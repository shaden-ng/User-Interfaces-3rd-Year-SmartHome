import type {Floor} from "../../model/floor.ts";
import axios from 'axios';

export async function getAllFloors() {
    const {data: floors} = await axios.get<Floor[]>(`/floors`);
    return floors;
}

export async function getFloor(id: string) {
    const {data: floor} = await axios.get<Floor>(`/floors/${id}`);
    return floor;
}