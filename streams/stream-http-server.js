import http from 'node:http'
import { Transform } from 'node:stream'
import { Writable } from 'node:stream'

class LoggerStream extends Writable {
    _write(chunk, encoding, callback) {
        console.log('Resposta:', chunk.toString())
        callback()
    }
}

class InverseNumberStream extends Transform {
    _transform(chunk, encoding, callback) {
        const transformed = Number(chunk.toString()) * -1

        console.log(transformed)

        // callback - função que o Node fornece para avisar que terminou de processar um chunk
        // Primeiro arg - erro ou null, Segundo arg - o dado transformado que será enviado para a próxima stream
        callback(null, Buffer.from(String(transformed))) // transforme essa string em um buffer
    }
}

// req - Readable Stream - ler dados da requisição
// res - Writable Stream - escrever dados na resposta para o frontend

const server = http.createServer(async (req, res) => { // todo lugar/função que usa await a função superior a ela precisa do async
    const buffers = []

    // await - aguarda cada pedaço (chunk) da stream ser retornado
    for await (const chunk of req) { // percorre cada pedaço da stream (req) e adiciona esse pedaço dentro do array de buffers
        buffers.push(chunk)
    }

    const fullStreamContent = Buffer.concat(buffers).toString()

    console.log(fullStreamContent)

    return res.end(fullStreamContent) // finalização da resposta que o servidor está enviando para o cliente

    // req 
    //     .pipe(new InverseNumberStream())
    //     .pipe(res)
})

server.listen(3334)