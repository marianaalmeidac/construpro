import { useState } from 'react';

type Material = {
  id: number;
  nome: string;
  categoria: string;
  preco: string;
  unidade: string;
  disponivel: boolean;
};

const materiais: Material[] = [
  {
    id: 1,
    nome: 'Cimento CP-II',
    categoria: 'Materiais básicos',
    preco: 'R$ 38,90',
    unidade: 'saco 50 kg',
    disponivel: true,
  },
  {
    id: 2,
    nome: 'Tijolo cerâmico',
    categoria: 'Alvenaria',
    preco: 'R$ 0,85',
    unidade: 'unidade',
    disponivel: true,
  },
  {
    id: 3,
    nome: 'Areia média',
    categoria: 'Materiais básicos',
    preco: 'R$ 180,00',
    unidade: 'm³',
    disponivel: true,
  },
  {
    id: 4,
    nome: 'Brita nº 1',
    categoria: 'Materiais básicos',
    preco: 'R$ 165,00',
    unidade: 'm³',
    disponivel: false,
  },
];

function CatalogoPage() {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Todas');

  const categorias = [
    'Todas',
    ...Array.from(new Set(materiais.map((material) => material.categoria))),
  ];

  const materiaisFiltrados = materiais.filter((material) => {
    const correspondeBusca = material.nome
      .toLowerCase()
      .includes(busca.toLowerCase());

    const correspondeCategoria =
      categoria === 'Todas' || material.categoria === categoria;

    return correspondeBusca && correspondeCategoria;
  });

  return (
    <section className="catalogo">
      <div className="catalogo__header">
        <div>
          <h1>Catálogo</h1>
          <p>Consulte os materiais disponíveis.</p>
        </div>
      </div>

      <div className="catalogo__filtros">
        <input
          type="text"
          placeholder="Buscar material..."
          value={busca}
          onChange={(event) => setBusca(event.target.value)}
        />

        <select
          value={categoria}
          onChange={(event) => setCategoria(event.target.value)}
        >
          {categorias.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {materiaisFiltrados.length === 0 ? (
        <p>Nenhum material encontrado.</p>
      ) : (
        <div className="catalogo__grid">
          {materiaisFiltrados.map((material) => (
            <article className="catalogo__card" key={material.id}>
              <h2>{material.nome}</h2>

              <p>
                <strong>Categoria:</strong> {material.categoria}
              </p>

              <p>
                <strong>Preço:</strong> {material.preco} / {material.unidade}
              </p>

              <p>
                <strong>Status:</strong>{' '}
                {material.disponivel ? 'Disponível' : 'Indisponível'}
              </p>

              <button type="button" disabled={!material.disponivel}>
                {material.disponivel
                  ? 'Solicitar material'
                  : 'Indisponível'}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default CatalogoPage;