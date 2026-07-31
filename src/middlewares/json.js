export async function json(req, res) {
    const buffers = []

    for await (const chunk of req) {
        buffers.push(chunk)
    }

    // depois, fazemos o parse do body em um objeto javascript
    try {
        req.body = JSON.parse(Buffer.concat(buffers).toString())
    } catch {
        req.body = null
    }
    res.setHeader('Content-type', 'application/json') // Tipo de conteúdo que está sendo retornado, ou seja, json

}