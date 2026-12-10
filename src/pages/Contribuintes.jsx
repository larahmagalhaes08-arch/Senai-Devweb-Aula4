import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Contribuintes() {
  const [contribuintes, setContribuintes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarContribuintes() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('contribuintes')
      .select('*')
      .order('nome')

    if (error) {
      alert('Erro ao consultar contribuintes: ' + error.message)
    } else {
      setContribuintes(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarContribuintes()
  }, [])

  async function excluirContribuinte(id) {
    if (!confirm('Deseja realmente excluir este contribuinte?')) return

    const { error } = await supabase
      .from('contribuintes')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir contribuinte: ' + error.message)
    } else {
      buscarContribuintes()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Contribuintes Cadastrados</h1>
        <Botao onClick={() => navegar('/novocontribuinte')}>Novo Contribuinte</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>CPF / CNPJ</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="5">Carregando contribuintes...</td>
            </tr>
          ) : contribuintes.length === 0 ? (
            <tr>
              <td colSpan="5">Nenhum contribuinte cadastrado.</td>
            </tr>
          ) : (
            contribuintes.map((contribuinte) => (
              <tr key={contribuinte.id}>
                <td>{contribuinte.nome}</td>
                <td>{contribuinte.email}</td>
                <td>{contribuinte.cpf_cnpj || '-'}</td>
                <td>{contribuinte.telefone || '-'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editarcontribuinte/${contribuinte.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirContribuinte(contribuinte.id)}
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

export default Contribuintes
