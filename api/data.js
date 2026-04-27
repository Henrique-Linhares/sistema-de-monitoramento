export const dados = [
    {
        id: '1',
        setor: 'USINAGEM',
        maquinas: [
            { id: 'm1', nome: 'Torno CNC - T01',        status: 'OPERANDO',   ligado: true  },
            { id: 'm2', nome: 'Fresa Industrial - F03',  status: 'OPERANDO',   ligado: true  },
            { id: 'm3', nome: 'Fiasa Industrial - F02',  status: 'OPERANDO',   ligado: true  },
            { id: 'm4', nome: 'Liso Industrial - F05',   status: 'OPERANDO',   ligado: true  },
            { id: 'm5', nome: 'Torno CNC - T02',         status: 'DESLIGADO',  ligado: false },
            { id: 'm6', nome: 'Retífica - R01',          status: 'MANUTENÇÃO', ligado: false },
        ],
    },
    {
        id: '2',
        setor: 'PINTURA',
        maquinas: [
            { id: 'm7', nome: 'Torno Pintura - T01',    status: 'MANUTENÇÃO',  ligado: true  },
            { id: 'm8', nome: 'Fresa Industrial - E02',  status: 'DESLIGADO', ligado: false },
            { id: 'm9', nome: 'Cabine de Pintura - C01', status: 'OPERANDO',  ligado: true  },
            { id: 'm10', nome: 'Estufa - E01',           status: 'OPERANDO',  ligado: true  },
        ],
    },
    {
        id: '3',
        setor: 'MONTAGEM FINAL',
        maquinas: [
            { id: 'm11', nome: 'Esteira - MT01',         status: 'OPERANDO',   ligado: true  },
            { id: 'm12', nome: 'Robô Solda - RS01',      status: 'OPERANDO',   ligado: true  },
            { id: 'm13', nome: 'Prensa Hidráulica - P01',status: 'MANUTENÇÃO',  ligado: false },
            { id: 'm14', nome: 'Parafusadeira - PF02',   status: 'OPERANDO',   ligado: true  },
            { id: 'm15', nome: 'Sensor QC - SQ01',       status: 'MANUTENÇÃO', ligado: false },
            { id: 'm16', nome: 'Esteira - MT02',         status: 'OPERANDO',   ligado: true  },
        ],
    },
    {
        id: '4',
        setor: 'Soldagem',
        maquinas: [
            { id: 'm17', nome: 'Robo A - CA01',  status: 'OPERANDO',  ligado: true  },
            { id: 'm18', nome: 'Maquina B - CB01',  status: 'DESLIGADO', ligado: false },
            { id: 'm19', nome: 'Compressor - CP01',  status: 'OPERANDO',  ligado: true  },
            { id: 'm20', nome: 'Filtro Industrial - FI01', status: 'OPERANDO', ligado: true },
        ],
    },
];

export function getDadosComoSections() {
    return dados.map((setor) => {
        const pares = [];
        for (let i = 0; i < setor.maquinas.length; i += 2) {
            pares.push({
                rowId: `${setor.id}-row-${i}`,
                maquinas: setor.maquinas.slice(i, i + 2),
            });
        }
        return {
            title: setor.setor,
            data: pares,
        };
    });
}