import axios from 'axios';
import type {NewRoomDto, Room} from "../../model/room.ts";

export async function getAllRooms() {
    const {data: rooms} = await axios.get<Room[]>(`/rooms`);
    return rooms;
}

export async function getRoomsByFloorId(floorId: string) {
    const {data: rooms} = await axios.get<Room[]>(`/rooms?floorsId=${floorId}`);
    return rooms;
}


export async function getRoom(id: string) {
    const {data: room} = await axios.get<Room>(`/rooms/${id}`);
    return room;
}

export async function addRoom(room: NewRoomDto) {
    const { data: newRoom } = await axios.post<Room>(`/rooms`, room);
    return newRoom;
}

export async function removeRoom(id: string) {
    const {data} = await axios.delete<Room>(`/rooms/${id}`);
    return data;
}

export async function updateRoom(id: string, room: Partial<NewRoomDto>) {
    const { data } = await axios.put<Room>(`/rooms/${id}`, room);
    return data;
}