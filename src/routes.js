import { Database } from "./database.js"
import { randomUUID } from 'node:crypto' // Unique Universal ID - ID Unico e Universal
import { buildRoutePath } from "./utils/build-route-path.js"

const database = new Database()

export const routes = [
    {
        method: 'GET',
        path: buildRoutePath('/users'),
        handler: (req, res) => { // função que será executada quando a rota for encontrada
            const { search } = req.query

            const users = database.select('users', search ? {
                name: search,
                email: search,
            } : null)

            // retorno de headers fazendo o caminho inverso, pois eles fazem parte da resposta que o servidor está enviando de volta para o cliente
            return res.end(JSON.stringify(users)) // conversão do array em JSON, logo após envia para o cliente
        }
    },
    {
        method: 'POST',
        path: buildRoutePath('/users'),
        handler: (req, res) => {
            const { name, email } = req.body // corpo da requisição/pegue as propriedades name e email que existem dentro de req.body e crie duas variáveis com esses mesmos nomes

            const user = {
                id: randomUUID(),
                name,
                email,
            }

            database.insert('users', user)

            return res.writeHead(201).end()
        }
    },
    {
        method: 'PUT',
        path: buildRoutePath('/users/:id'),
        handler: (req, res) => {
            const { id } = req.params// const id = req.params.id
            const { name, email } = req.body

            database.update('users', id, {
                name,
                email,
            })

            return res.writeHead(204).end() // resposta de sucesso, mas sem conteúdo de retorno
        },
    },
    {
        method: 'DELETE',
        path: buildRoutePath('/users/:id'),
        handler: (req, res) => {
            const { id } = req.params // const id = req.params.id

            database.delete('users', id)

            return res.writeHead(204).end() // resposta de sucesso, mas sem conteúdo de retorno
        },
    }
]
