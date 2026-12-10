import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoContribuinte() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [cpfCnpj, setCpfCnpj] = useState('')
  const [telefone, setTelefone] = useState('')
  const navegar = useNavigate()

  async function cadastrarContribuinte(e) {
    e.preventDefault()

    if (!nome || !email) {
      alert('Preencha nome e e-mail!')
      return
    }

    const { error } = await supabase
      .from('contribuintes')
      .insert({
        nome: nome,
        email: email,
        cpf_cnpj: cpfCnpj,
        telefone: telefone
      })

    if (error) {
      alert('Erro ao cadastrar contribuinte: ' + error.message)
    } else {
      alert('Contribuinte cadastrado com sucesso!')
      navegar('/contribuintes')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Novo Contribuinte</h1>
        <form onSubmit={cadastrarContribuinte}>
          <CampoTexto
            label="Nome Completo / Razão Social"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Carlos Eduardo Santos"
          />
          <CampoTexto
            label="E-mail"
            tipo="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="carlos@email.com"
          />
          <CampoTexto
            label="CPF ou CNPJ"
            value={cpfCnpj}
            onChange={(e) => setCpfCnpj(e.target.value)}
            placeholder="000.000.000-00"
            required={false}
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(24) 99999-9999"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/contribuintes')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoContribuinte
