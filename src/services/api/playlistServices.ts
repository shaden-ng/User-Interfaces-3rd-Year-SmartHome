import axios from "axios";
import type {Playlist} from "../../model/playlist.ts";

export async function getPlaylist(name: string) {
    const {data: playlist} = await axios.get<Playlist>(`/playlists?name=${name}`);
    return playlist;
}