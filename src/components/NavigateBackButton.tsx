import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import {Button} from "@mui/material";
import {useNavigate} from "react-router";

export function NavigateBackButton() {
    const navigate = useNavigate();

    return (
        <Button onClick={() => navigate(-1)}
                style={{
                    position: "absolute",
                    top: "1rem",
                    minWidth: "auto",
                    padding: 4,
                }}>
            <ArrowBackIosNewIcon/>
        </Button>
    )
}