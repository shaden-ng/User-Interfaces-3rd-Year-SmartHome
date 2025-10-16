import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import {Button} from "@mui/material";
import {useNavigate} from "react-router";

export function NavigateBackButton() {
    const navigate = useNavigate();

    return (
        <Button
            onClick={() => navigate(-1)}
            className={"menu-buttons"}
            sx={{
                border: "3px solid #007bff"
            }}
        >
            <ArrowBackIosNewIcon/>
        </Button>
    )
}