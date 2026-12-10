import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarImovel() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [inscricaoImobiliaria, setInscricaoImobiliaria] = useState('')
  const [proprietario, setProprietario] = useState('')
  const [endereco, setEndereco] = useState('')
  const [valorIptu, setValorIptu] = useState('')
  const [statusPagamento, setStatusPagamento] = useState('')

  useEffect(() => {
    async function buscarImovel() {
      const { data, error } = await supabase
        .from('imoveis')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setInscricaoImobiliaria(data.inscricao_imobiliaria)
        setProprietario(data.proprietario)
        setEndereco(data.endereco)
        setValorIptu(data.valor_iptu)
        setStatusPagamento(data.status_pagamento || 'Em aberto')
      }
    }

    buscarImovel()
  }, [id])

  async function atualizarImovel(e) {
    e.preventDefault()

    if (!inscricaoImobiliaria || !proprietario || !endereco || !valorIptu) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('imoveis')
      .update({
        inscricao_imobiliaria: inscricaoImobiliaria,
        proprietario: proprietario,
        endereco: endereco,
        valor_iptu: valorIptu,
        status_pagamento: statusPagamento
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar imóvel: ' + error.message)
    } else {
      alert('Imóvel atualizado com sucesso!')
      navegar('/imoveis')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Imóvel / Guia IPTU</h1>
        <form onSubmit={atualizarImovel}>
          <CampoTexto
            label="Inscrição Imobiliária"
            value={inscricaoImobiliaria}
            onChange={(e) => setInscricaoImobiliaria(e.target.value)}
          />
          <CampoTexto
            label="Proprietário"
            value={proprietario}
            onChange={(e) => setProprietario(e.target.value)}
          />
          <CampoTexto
            label="Endereço do Imóvel"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
          />
          <CampoTexto
            label="Valor do IPTU"
            value={valorIptu}
            onChange={(e) => setValorIptu(e.target.value)}
          />
          <CampoTexto
            label="Situação do Pagamento"
            value={statusPagamento}
            onChange={(e) => setStatusPagamento(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/imoveis')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarImovel
