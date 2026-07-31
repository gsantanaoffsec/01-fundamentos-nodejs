import http from 'node:http'
import { json } from './middlewares/json.js'
import { routes } from './routes.js'
import { extractQueryParams } from './utils/extract-route-params.js'

// GET, POST, PUT, PATCH, DELETE

// GET - Buscar um recursp do backend
// POST - Criar um recurso no backend
// PUT - Atualizar um recurso no backend (atualizar vários campos ao mesmo tempo)
// PATCH - Atualizar uma informação específica de um recurso no backend
// DELETE - Deletar um recurso no backend

// Aplicação stateful - sempre terá algum tipo de informação guardada localmente na memória, porém toda vez que reinicia, todos os dados são perdidos 
// Aplicação stateless - não salva nada em memória, geralmente salva em dispositivos externos (banco de dados, arquivos de texto e etc)

const server = http.createServer(async (req, res) => {
    // leitura completa do corpo da requisição
    const { method, url } = req

    await json(req, res) // aguarda executar o código antes de prosseguir

    const route = routes.find(route => {
        return route.method == method && route.path.test(url)
    })

    if (route) {
        const routeParams = req.url.match(route.path)

        // console.log(extractQueryParams(routeParams.groups.query))

        const { query, ...params } = routeParams.groups

        req.params = params
        req.query = query ? extractQueryParams(query) : {}

        return route.handler(req, res)
    }

    return res.writeHead(404).end()
})

server.listen(3333)
