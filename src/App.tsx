import {createTheme, ThemeProvider} from "@mui/material";
import "./App.css"
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import FloorPage from "./pages/FloorPage.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import axios from "axios";
import AllFloorPage from "./pages/AllFloorPage.tsx";
import RoomPage from "./pages/RoomPage.tsx";
import UserContextProvider from "./context/userContextProvider.tsx";
import {UserContext} from "./context/userContext.ts";
import {useContext} from "react";
import {Alert, Box, Button, Stack, AppBar, Toolbar, Avatar, Typography} from "@mui/material";
import type {Role} from "./model/user.ts";

axios.defaults.baseURL = "http://localhost:3000";

const userAdmin = {
    username: "Koray Sels",
    role: "admin" as Role,
    profilePicture: "https://media.licdn.com/dms/image/v2/C4D03AQGHrltVdzoL5w/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1649426527389?e=2147483647&v=beta&t=18cVXrI1bAsCEpYj79qXQKA0O61Nt6U87nn8Cdulm6g"
}

const userStandard = {
    username: "Bart Vochten",
    role: "user" as Role,
    profilePicture: "https://media.licdn.com/dms/image/v2/C4E03AQGTHpSW_twG-g/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1652211659598?e=2147483647&v=beta&t=1FyCTdHtEtyWJ-VtVxiohyPw6I_tPJNO9SyU0sc1TLA"
}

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
                <UserContextProvider>
                    <ThemeProvider theme={theme}>
                        <AppContent/>
                    </ThemeProvider>
                </UserContextProvider>
            </BrowserRouter>
        </QueryClientProvider>
    );
}

// function AppContent() {
//     const {user, setUser} = useContext(UserContext);
//
//     if (user === null) {
//         return (
//             <div>
//                 <Stack direction="row" spacing={3}>
//                     <Button className={"menu-buttons secondary"}
//                             sx={{px: 3}}
//                             onClick={() => setUser(userAdmin)}
//                     >
//                         Admin
//                     </Button>
//                     <Button className={"menu-buttons secondary"}
//                             sx={{px: 3}}
//                             onClick={() => setUser(userStandard)}
//                     >
//                         User
//                      </Button>
//                 </Stack>
//             </div>
//         );
//     }
//
//     if (user.role === "user") {
//         return (
//             <Box display="flex" justifyContent="center" mt={10}>
//                 <Alert severity="warning">
//                     <strong>Access denied:</strong> Only administrators can use this application.
//                 </Alert>
//             </Box>
//         );
//     } else if (user.role === "admin") {
//         return (
//             <Routes>
//                 <Route path={"/floors/:floorsId/rooms/:id"} element={<RoomPage/>}/>
//                 <Route path={"/floors/:id"} element={<FloorPage/>}/>
//                 <Route path={"/floors"} element={<AllFloorPage/>}/>
//                 <Route path={"/"} element={<Navigate to="/floors"/>}/>
//             </Routes>
//         );
//     }
// }

function AppContent() {
    const {user, setUser} = useContext(UserContext);

    return (
        <>
            <AppBar
                sx={{
                    background: "linear-gradient(135deg, #007bff, #00b4d8)",
                }}>
                <Toolbar sx={{justifyContent: "space-between"}}>
                    <Stack direction="row" spacing={2}>
                        <Button color="inherit" onClick={() => setUser(userAdmin)}>
                            Admin
                        </Button>
                        <Button color="inherit" onClick={() => setUser(userStandard)}>
                            User
                        </Button>
                    </Stack>

                    {user && (
                        <Stack direction="row" spacing={1} alignItems="center" m={1}>
                            <Button
                                color="inherit"
                                onClick={() => setUser(null)}
                            >
                                Logout
                            </Button>
                            <Stack alignItems={"center"}>
                                <Avatar alt={user.username} src={user.profilePicture}/>
                                <Typography variant={"caption"}>{user.username}</Typography>
                            </Stack>
                        </Stack>
                    )}
                </Toolbar>
            </AppBar>

            {user === null ? (
                <Box display="flex" justifyContent="center" mt={10}>
                    <Alert severity="info">Select a role to continue.</Alert>
                </Box>
            ) : user.role === "user" ? (
                <Box display="flex" justifyContent="center" mt={10}>
                    <Alert severity="warning">
                        <strong>Access denied:</strong> Only administrators can use this application.
                    </Alert>
                </Box>
            ) : (
                <Routes>
                    <Route path="/floors/:floorsId/rooms/:id" element={<RoomPage/>}/>
                    <Route path="/floors/:id" element={<FloorPage/>}/>
                    <Route path="/floors" element={<AllFloorPage/>}/>
                    <Route path="/" element={<Navigate to="/floors"/>}/>
                </Routes>
            )}
        </>
    );
}

export default App;