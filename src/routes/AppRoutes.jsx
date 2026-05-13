import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from '../pages/login/Login'
import DashboardProfessor from '../pages/professor/DashboardProfessor'
import DashboardGestor from '../pages/gestor/DashboardGestor'

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route
                    path="/professor"
                    element={<DashboardProfessor />}
                />

                <Route
                    path="/gestor"
                    element={<DashboardGestor />}
                />
            </Routes>
        </BrowserRouter>
    )
}