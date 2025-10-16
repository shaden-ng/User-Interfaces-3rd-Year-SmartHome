import type {Floor, NewFloorDto} from "../../model/floor.ts";
import axios from 'axios';

export async function getAllFloors() {
    const {data: floors} = await axios.get<Floor[]>(`/floors`);
    return floors;
}

export async function getFloor(id: string) {
    const {data: floor} = await axios.get<Floor>(`/floors/${id}`);
    return floor;
}

export async function addFloor(floor: NewFloorDto) {
    const {data: newFloor} = await axios.post<Floor>(`/floors`, floor);
    return newFloor;
}

export async function removeFloor(id: string) {
    const {data} = await axios.delete<Floor>(`/floors/${id}`);
    return data;
}

export async function updateFloor(id: string, floor: Partial<NewFloorDto>) {
    const { data } = await axios.put<Floor>(`/floors/${id}`, floor);
    return data;
}