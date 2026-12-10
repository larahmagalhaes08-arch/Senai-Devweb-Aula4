import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoImovel() {
  const [inscricaoImobiliaria, setInscricaoImobiliaria] = useState('')
  const [proprietario, setProprietario] = useState('')
  const [endereco, setEndereco] = useState('')
  const [valorIptu, setValorIptu] = useState('')
  const [statusPagamento, setStatusPagamento] = useState('Em aberto')
  const navegar = useNavigate()

  async function cadastrarImovel(e) {
    e.preventDefault()

    if (!inscricaoImobiliaria || !proprietario || !endereco || !valorIptu) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('imoveis')
      .insert({
        inscricao_imobiliaria: inscricaoImobiliaria,
        proprietario: proprietario,
        endereco: endereco,
        valor_iptu: valorIptu,
        status_pagamento: statusPagamento
      })

    if (error) {
      alert('Erro ao cadastrar imóvel: ' + error.message)
    } else {
      alert('Imóvel cadastrado com sucesso!')
      navegar('/imoveis')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Novo Imóvel / Guia IPTU</h1>
        <form onSubmit={cadastrarImovel}>
          <CampoTexto
            label="Inscrição Imobiliária"
            value={inscricaoImobiliaria}
            onChange={(e) => setInscricaoImobiliaria(e.target.value)}
            placeholder="Ex: 01.04.128.0045.001"
          />
          <CampoTexto
            label="Proprietário"
            value={proprietario}
            onChange={(e) => setProprietario(e.target.value)}
            placeholder="Ex: Carlos Eduardo Santos"
          />
          <CampoTexto
            label="Endereço do Imóvel"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
            placeholder="Rua das Acácias, 120 - Centro"
          />
          <CampoTexto
            label="Valor do IPTU"
            value={valorIptu}
            onChange={(e) => setValorIptu(e.target.value)}
            placeholder="Ex: R$ 1.250,00"
          />
          <CampoTexto
            label="Situação do Pagamento"
            value={statusPagamento}
            onChange={(e) => setStatusPagamento(e.target.value)}
            placeholder="Ex: Pago, Em aberto, Parcelado"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/imoveis')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoImovel
