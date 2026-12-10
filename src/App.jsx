import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Contribuintes from './pages/Contribuintes'
import NovoContribuinte from './pages/NovoContribuinte'
import EditarContribuinte from './pages/EditarContribuinte'
import Imoveis from './pages/Imoveis'
import NovoImovel from './pages/NovoImovel'
import EditarImovel from './pages/EditarImovel'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((_evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p style={{ padding: '20px' }}>Carregando sistema...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/contribuintes"
          element={
            <RotaProtegida sessao={sessao}>
              <Contribuintes />
            </RotaProtegida>
          }
        />

        <Route
          path="/novocontribuinte"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoContribuinte />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarcontribuinte/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarContribuinte />
            </RotaProtegida>
          }
        />

        <Route
          path="/imoveis"
          element={
            <RotaProtegida sessao={sessao}>
              <Imoveis />
            </RotaProtegida>
          }
        />

        <Route
          path="/novoimovel"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoImovel />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarimovel/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarImovel />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
