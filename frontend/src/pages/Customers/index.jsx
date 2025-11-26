import { useEffect, useState } from 'react'
import { deleteCustomer, getCustomers } from '../../api/customers'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

function Customers() {
  const [ customers, setCustomers ] = useState([])

  const handleDelete = async (id) => {
    const response = await deleteCustomer(id)

    if (response.status !== 204) {
      toast("Erro ao deletar, tentar novamente, mais tarde.")
      return
    }

    setCustomers(prev => prev.filter(customer => customer.id !== id))
  }

  const handleUpdate = async (customer) => {
    navigate('/update/customer', { state: { customer } })
  }

  useEffect(() => {
    async function carregar() {
      const allCustomers = await getCustomers()
      setCustomers(allCustomers)
    }
    carregar()
  }, [])

  return (
    <main>
      <div>
        <Link to={'/create/customer'}>
          <button>Criar</button>
        </Link>
        <div>
          <label>Nome</label>
          <label>Email</label>
          <label>Ações</label>
        </div>
        {
          customers.length == 0
            ? <>Não tem ninguém</>
            : customers.map(customer =>
              <div key={customer.id}>
                <label>{ customer.name }</label>
                <label>{ customer.email }</label>
                <div>
                  <button type='button' onClick={() => handleUpdate(customer)}>Alterar</button>
                  <button type='button' onClick={() => handleDelete(customer.id)}>Deletar</button>
                </div>
              </div>)
        }
      </div>
    </main>
  )
}

export default Customers