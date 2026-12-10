import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
  const [totalContribuintes, setTotalContribuintes] = useState(0)
  const [totalImoveis, setTotalImoveis] = useState(0)

  useEffect(() => {
    async function carregarIndicadores() {
      const { count: qtdContribuintes } = await supabase
        .from('contribuintes')
        .select('*', { count: 'exact', head: true })

      const { count: qtdImoveis } = await supabase
        .from('imoveis')
        .select('*', { count: 'exact', head: true })

      setTotalContribuintes(qtdContribuintes || 0)
      setTotalImoveis(qtdImoveis || 0)
    }

    carregarIndicadores()
  }, [])

  return (
    <PaginaLayout>
      <h2>Painel Geral do IPTU</h2>
      <p>Bem-vindo ao sistema de gerenciamento de contribuintes, imóveis e guias de IPTU.</p>

      <div className="indicadores">
        <CartaoIndicador titulo="Contribuintes Cadastrados" valor={totalContribuintes} />
        <CartaoIndicador titulo="Imóveis Registrados" valor={totalImoveis} />
        <CartaoIndicador titulo="Exercício Fiscal" valor="2026" />
      </div>
    </PaginaLayout>
  )
}

export default Dashboard
