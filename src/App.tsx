import {createTheme, ThemeProvider} from "@mui/material";
import "./App.css"
import {BrowserRouter, Route, Routes} from "react-router";
import FloorPage from "./pages/FloorPage.tsx";

// const queryClient = new QueryClient()

const theme = createTheme({
    colorSchemes: {
        dark: true,
        light: true,
    }
})

function App() {
    return (
        <BrowserRouter>
            <ThemeProvider theme={theme}>
                <Routes>
                    <Route path={"/floors/:id"} element={<FloorPage/>}></Route>
                </Routes>
            </ThemeProvider>
        </BrowserRouter>
    )
}

export default App;