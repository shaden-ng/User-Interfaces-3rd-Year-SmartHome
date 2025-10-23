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

// default values
export const ROOM_DEFAULTS = {
    name: "New Room",
    width: ROOM_MAX_WIDTH,
    height: ROOM_MAX_HEIGHT,
    x: ROOM_MIN_X,
    y: ROOM_MIN_Y,
    description: ""
}

/*
 * DOMOTICA
 */
export const DOMOTICA_UPC_CODE_LENGTH = 13
export const DOMOTICA_MIN_X = 0
export const DOMOTICA_MIN_Y = 0

export const LIGHT_SWITCH_MIN_BRIGHTNESS = 0
export const LIGHT_SWITCH_MAX_BRIGHTNESS = 100

export const HEATER_MIN_VALUE = 10
export const HEATER_MAX_VALUE = 30

export const AUDIO_MIN_VOLUME = 0
export const AUDIO_MAX_VOLUME = 20

// default values
export const LIGHT_SWITCH_DEFAULT_VALUE = false
export const LIGHT_SWITCH_DEFAULT_BRIGHTNESS = 100

export const HEATER_DEFAULT_VALUE = 16

export const DOOR_LOCK_DEFAULT_VALUE = false

export const AUDIO_DEFAULT_VOLUME = 0
export const AUDIO_DEFAULT_PLAYLIST = "classic"

