import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarContribuinte() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [cpfCnpj, setCpfCnpj] = useState('')
  const [telefone, setTelefone] = useState('')

  useEffect(() => {
    async function buscarContribuinte() {
      const { data, error } = await supabase
        .from('contribuintes')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setNome(data.nome)
        setEmail(data.email)
        setCpfCnpj(data.cpf_cnpj || '')
        setTelefone(data.telefone || '')
      }
    }

    buscarContribuinte()
  }, [id])

  async function atualizarContribuinte(e) {
    e.preventDefault()

    if (!nome || !email) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('contribuintes')
      .update({
        nome: nome,
        email: email,
        cpf_cnpj: cpfCnpj,
        telefone: telefone
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar contribuinte: ' + error.message)
    } else {
      alert('Contribuinte atualizado com sucesso!')
      navegar('/contribuintes')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Contribuinte</h1>
        <form onSubmit={atualizarContribuinte}>
          <CampoTexto
            label="Nome Completo / Razão Social"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <CampoTexto
            label="E-mail"
            tipo="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <CampoTexto
            label="CPF ou CNPJ"
            value={cpfCnpj}
            onChange={(e) => setCpfCnpj(e.target.value)}
            required={false}
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/contribuintes')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarContribuinte
