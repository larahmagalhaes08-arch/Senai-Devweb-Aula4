import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Imoveis() {
  const [imoveis, setImoveis] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarImoveis() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('imoveis')
      .select('*')
      .order('inscricao_imobiliaria')

    if (error) {
      alert('Erro ao consultar imóveis: ' + error.message)
    } else {
      setImoveis(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarImoveis()
  }, [])

  async function excluirImovel(id) {
    if (!confirm('Deseja realmente excluir este imóvel?')) return

    const { error } = await supabase
      .from('imoveis')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir imóvel: ' + error.message)
    } else {
      buscarImoveis()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Imóveis e Guias de IPTU</h1>
        <Botao onClick={() => navegar('/novoimovel')}>Novo Imóvel</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>Inscrição</th>
            <th>Proprietário</th>
            <th>Endereço</th>
            <th>Valor IPTU</th>
            <th>Situação</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="6">Carregando imóveis...</td>
            </tr>
          ) : imoveis.length === 0 ? (
            <tr>
              <td colSpan="6">Nenhum imóvel cadastrado.</td>
            </tr>
          ) : (
            imoveis.map((imovel) => (
              <tr key={imovel.id}>
                <td>{imovel.inscricao_imobiliaria}</td>
                <td>{imovel.proprietario}</td>
                <td>{imovel.endereco}</td>
                <td>{imovel.valor_iptu}</td>
                <td>{imovel.status_pagamento || 'Em aberto'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editarimovel/${imovel.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirImovel(imovel.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </PaginaLayout>
  )
}

export default Imoveis
