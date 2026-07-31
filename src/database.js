import fs from 'node:fs/promises'

const databasePath = new URL('db.json', import.meta.url)

// export permite que outros arquivos a utilizem
export class Database {
    // no server.js, estamos salvando os usuários como um array, mas pq aqui iniciamos como objeto ?
    // a ideia é utilizar o mesmo banco de dados para salvar mais informações e não apenas usuários
    #database = {}

    constructor() {
        fs.readFile(databasePath, 'utf8').then(data => { // leitura completa do arquivo
            this.#database = JSON.parse(data) // depois, salva os dados dentro do banco de dados 
        })
            .catch(() => { // caso o arquivo não exista, o arquivo é criado vazio
                this.#persist()
            })
    }

    #persist() {
        fs.writeFile(databasePath, JSON.stringify(this.#database))
    }

    // o que .entries faz ?
    // se eu tenho
    // { name: "Diogo", email: "Diogo" }
    // cria um array com outros dois arrays dentro
    // [ ['name', 'Diogo'], ['email', 'Diogo'] ]

    select(table, search) { // search - parâmetro para filtrar a lista
        let data = this.#database[table] ?? [] // retorna os dados da tabela ou um array vazio caso ela não exista.

        if (search) {
            data = data.filter(row => {
                // sobre o "some", ele percorre o array e se pelo menos uma das vezes que ele percorrer e retornar true, 
                // quer dizer que o item do array deve ser incluido no filtro
                return Object.entries(search).some(([key, value]) => {
                    // se nessa linha, na proprieda key, inclui o valor que estou buscando 
                    return row[key].toLowerCase().includes(value.toLowerCase())
                })
            })
        }

        return data
    }

    insert(table, data) { // tabela / dados que eu quero fazer a inserção
        if (Array.isArray(this.#database[table])) { // se existir um array JÁ inserido na tabela
            this.#database[table].push(data) // inserção dos dados na tabela
        } else {
            this.#database[table] = [data] // cria um novo array com os dados recebidos
        }

        this.#persist();

        return data
    }

    update(table, id, data) {
        const rowIndex = this.#database[table].findIndex(row => row.id == id)

        // caso não encontre, o índice retornado é -1 
        if (rowIndex > -1) {
            this.#database[table][rowIndex] = { id, ...data }
            //salva o banco de dados com a informação removida 
            this.#persist()
        }
    }

    delete(table, id) {
        // percorre cada registro de users, procurando se existe um usuário com o id igual ao id que eu quero deletar
        // se existir ele me retorna qual o índice dessa informação, qual o índice na posição do array que eu quero apagar
        const rowIndex = this.#database[table].findIndex(row => row.id == id)

        // caso não encontre, o índice retornado é -1 
        if (rowIndex > -1) {
            this.#database[table].splice(rowIndex, 1)
            //salva o banco de dados com a informação removida 
            this.#persist()
        }
    }
}
