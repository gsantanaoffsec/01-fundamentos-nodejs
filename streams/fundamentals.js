// process.stdin - tudo que for recebido como entrada é encaminhado (pipe) para uma saída (stdout), ou seja, aqui stream de leitura
//    .pipe(process.stdout) // aqui stream de escrita

import { Readable, Writable, Transform } from 'node:stream'

class OneToHundredStream extends Readable {
    index = 1

    _read() { // método
        const i = this.index++

        setTimeout(() => {
            if (i > 100) {
                this.push(null) // método utilizado para uma readable stream forncer informações pra quem estiver consumindo ela
            } else {
                const buf = Buffer.from(String(i)) // recebe a informação que será convertida no formato buffer

                this.push(buf) // tudo enviado aqui é um chunk, ou seja, entregue para quem estiver lendo essa stream
            }
        }, 1000)
    }
}

class InverseNumberStream extends Transform {
    _transform(chunk, encoding, callback) {
        const transformed = Number(chunk.toString()) * -1

        // callback - função que o Node fornece para avisar que terminou de processar um chunk
        // Primeiro arg - erro ou null, Segundo arg - o dado transformado que será enviado para a próxima stream
        callback(null, Buffer.from(String(transformed))) // transforme essa string em um buffer
    }
}

class MultiplyByTenStream extends Writable {
    _write(chunk, encoding, callback) { // chunk é o pedaço que a gente leu da stream de leitura
        console.log(Number(chunk.toString()) * 10)
        callback()
    }
}


new OneToHundredStream()
    .pipe(new InverseNumberStream)
    .pipe(new MultiplyByTenStream())