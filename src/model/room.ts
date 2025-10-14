export type Room = {
    id: string,
    name: string,
    floorsId: string,
    width: number,
    height: number,
    x: number,
    y: number,
    description: string
}

export type NewRoomDto = Omit<Room, "id">
