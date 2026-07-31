// ?search=Diogo&page=2
// ['search=Diego', 'page=2']
// logo após o split, fica:
// ['search', 'Diogo']
// ['page', '2']

export function extractQueryParams(query) {
    // remove o primeiro caracter, no caso o "?"
    return query.substr(1).split('&').reduce((queryParams, param) => { // reduce - método do js que percorre o array e transforma ele em outra coisa qualquer
        const [key, value] = param.split('=') // divisão da url

        queryParams[key] = value

        return queryParams
    }, {})
}