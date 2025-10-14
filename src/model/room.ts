export type Room = {
    id: number,
    name: string,
    floorId: string,
    width: number,
    height: number,
    x: number,
    y: number,
    description: string
}

export type NewRoomDto = Omit<Room, "id">
