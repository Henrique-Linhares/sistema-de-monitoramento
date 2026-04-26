export const dados = [
    {
        id: '1',
        setor: 'USINAGEM',
        maquinas: [
            { id: 'm1', nome: 'Torno CNC - T01', status: 'OPERANDO', ligado: true },
            { id: 'm2', nome: 'Fresa Industrial - F03', status: 'OPERANDO', ligado: true },
            { id: 'm3', nome: 'Fiasa Industrial - F02', status: 'OPERANDO', ligado: true },
            { id: 'm4', nome: 'Liso Industrial - F05', status: 'OPERANDO', ligado: true },
        ],
    },
    {
        id: '2',
        setor: 'PINTURA',
        maquinas: [
            { id: 'm5', nome: 'Torno Pintura - T01', status: 'OPERANDO', ligado: true },
            { id: 'm6', nome: 'Fresa Industrial - E02', status: 'DESLIGADO', ligado: false },
        ],
    },
];