import { Readable } from 'node:stream'

class OneToHundredStream extends Readable {
    index = 1

    _read() { // método
        console.log('_read chamado')
        const i = this.index++

        setTimeout(() => {
            if (i > 5) {
                this.push(null) // método utilizado para uma readable stream forncer informações pra quem estiver consumindo ela
            } else {
                const buf = Buffer.from(String(i)) // recebe a informação que será convertida no formato buffer

                console.log('Enviando:', i)
                this.push(buf) // tudo enviado aqui é um chunk
            }
        }, 1000)
    }
}

const response = await fetch('http://localhost:3334', { // "leia tudo que o servidor me enviou"
    method: 'POST', // usado no envio de dados, quando o cliente envia um corpo na requisição
    body: new OneToHundredStream(),
    duplex: 'half',
})

console.log(response.status)

console.log(await response.text())

fetch('http://localhost:3334', {
    method: 'POST', // pra simular o envio de informações aos poucos para o backend, a stream em uma req HTTP ela só pode ser enviada se for POST ou PUT
    body: new OneToHundredStream(),
    duplex: 'half',
}).then(response => {
    return response.text()
}).then(data => {
    console.log(data)
})

// fetch('http://localhost:3334', {
//     method: 'POST',
//     body: new OneToHundredStream(),
//     duplex: 'half',
// }).then(async response => {
//     console.log(await response.text())
// })









