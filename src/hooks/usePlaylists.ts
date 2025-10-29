import {useSuspenseQuery} from "@tanstack/react-query";
import {getPlaylist} from "../services/api/playlistServices.ts";

export function usePlaylist(name: string) {
    const {data: playlist} = useSuspenseQuery({
        queryKey: ["playlists", name],
        queryFn: () => getPlaylist(name)
    })

    return {
        playlist: playlist,
    };
}