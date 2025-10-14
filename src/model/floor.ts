export type Floor = {
    id: string
    name: string
    width: number
    height: number
    x: number
    y: number
    description: string
}

export type NewRoomDto = Omit<Floor, "id">
