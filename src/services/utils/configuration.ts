/*
 * GENERAL
 */
export const MIN_NAME_LENGTH = 2
export const MAX_NAME_LENGTH = 20
export const MAX_DESCRIPTION_LENGTH = 200

/*
 * FLOOR
 */
export const FLOOR_MIN_WIDTH = 1
export const FLOOR_MIN_HEIGHT = 1
export const FLOOR_MAX_WIDTH = 500
export const FLOOR_MAX_HEIGHT = 500

export const FLOOR_MIN_X = 0
export const FLOOR_MIN_Y = 0
export const FLOOR_MAX_X = 400
export const FLOOR_MAX_Y = 400

export const FLOOR_DEFAULTS = {
    name: "New Floor",
    width: FLOOR_MAX_WIDTH,
    height: FLOOR_MAX_HEIGHT,
    x: FLOOR_MIN_X,
    y: FLOOR_MIN_Y,
    description: ""
}

/*
 * ROOM
 */
export const ROOM_MIN_WIDTH = 1
export const ROOM_MIN_HEIGHT = 1
export const ROOM_MIN_X = 0
export const ROOM_MIN_Y = 0

export const ROOM_MAX_WIDTH = 500
export const ROOM_MAX_HEIGHT = 500
export const ROOM_MAX_X = 400
export const ROOM_MAX_Y = 400

export const ROOM_DEFAULTS = {
    name: "New Room",
    width: ROOM_MAX_WIDTH,
    height: ROOM_MAX_HEIGHT,
    x: ROOM_MIN_X,
    y: ROOM_MIN_Y,
    description: ""
}
