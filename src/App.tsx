import {createTheme, ThemeProvider} from "@mui/material";
import "./App.css"
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import FloorPage from "./pages/FloorPage.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import axios from "axios";
import AllFloorPage from "./pages/AllFloorPage.tsx";
import RoomPage from "./pages/RoomPage.tsx";

axios.defaults.baseURL = "http://localhost:3000";
const queryClient = new QueryClient()

const theme = createTheme({
    colorSchemes: {
        dark: true,
        light: true,
    }
})

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <ThemeProvider theme={theme}>
                    <Routes>
                        <Route path={"/floors/:floorsId/rooms/:id"} element={<RoomPage/>}></Route>
                        <Route path={"/floors/:id"} element={<FloorPage/>}></Route>
                        <Route path={"/floors"} element={<AllFloorPage></AllFloorPage>}/>
                        <Route path={"/"} element={<Navigate to="/floors"/>}/>
                    </Routes>
                </ThemeProvider>
            </BrowserRouter>
        </QueryClientProvider>
    )
}

export default App;