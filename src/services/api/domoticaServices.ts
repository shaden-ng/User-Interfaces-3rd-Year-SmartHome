import axios from 'axios';
import type {DomoticaControl, NewDomoticaDto} from "../../model/baseControl.ts";

export async function getDomoticasByRoomsId(roomsId: string) {
    const {data: domoticas} = await axios.get<DomoticaControl[]>(`/domoticas?roomsId=${roomsId}`);
    return domoticas;
}

export async function getDomotica(id: string) {
    const {data: domoticas} = await axios.get<DomoticaControl>(`/domoticas/${id}`);
    return domoticas;
}

export async function addDomotica(domotica: NewDomoticaDto) {
    const {data: newDomotica} = await axios.post<DomoticaControl>(`/domoticas`, domotica);
    return newDomotica;
}

export async function removeDomotica(id: string) {
    const {data} = await axios.delete<DomoticaControl>(`/domoticas/${id}`);
    return data;
}

export async function updateDomotica(id: string, domotica: Partial<NewDomoticaDto>) {
    const { data } = await axios.put<DomoticaControl>(`/domoticas/${id}`, domotica);
    return data;
}