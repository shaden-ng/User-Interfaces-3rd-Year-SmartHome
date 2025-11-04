import type {DomoticaFormValues} from "../../../validation/domoticaschema.ts";
import {BaseDomoticaDialog} from "./BaseDomoticaDialog.tsx";

interface DomoticaDialogProps {
    domotica: DomoticaFormValues;
    isOpen: boolean;
    onEditRoom: (values: DomoticaFormValues) => void;
    onClose: () => void;
}

function EditDomoticaDialog({domotica, isOpen, onEditRoom, onClose}: DomoticaDialogProps) {
    const domoticaValues = {
        ...domotica,
    }

    return (
        <BaseDomoticaDialog
            isOpen={isOpen}
            onSubmit={onEditRoom}
            onClose={onClose}
            defaultValues={domoticaValues}
            type= {domotica.type}
            submitLabel={"Save Changes"}
        />
    )
}

export default EditDomoticaDialog
