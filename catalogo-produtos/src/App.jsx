import { useState, useEffect } from 'react';
import ProdutoCard from './components/ProdutoCard';

function App() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [novoProduto, setNovoProduto] = useState({
    nome: '',
    preco: '',
    descricao: '',
    imagem: 'https://via.placeholder.com/150'
  });

  useEffect(() => {
    const dadosMock = [
      { id: 1, nome: 'Produto 1', preco: 29.99, descricao: 'Descrição do produto 1', imagem: 'https://via.placeholder.com/150' },
      { id: 2, nome: 'Produto 2', preco: 49.99, descricao: 'Descrição do produto 2', imagem: 'https://via.placeholder.com/150' },
    ];

    setTimeout(() => {
      setProdutos(dadosMock);
      setLoading(false);
    }, 2000);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNovoProduto({ ...novoProduto, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!novoProduto.nome || !novoProduto.preco || !novoProduto.descricao) {
      alert('Preencha todos os campos obrigatórios!');
      return;
    }
    const parsedPreco = parseFloat(novoProduto.preco);
    if (isNaN(parsedPreco)) {
      alert('O preço deve ser um número válido!');
      return;
    }
    const novoId = produtos.length + 1;
    setProdutos([...produtos, { ...novoProduto, preco: parsedPreco, id: novoId }]);
    setNovoProduto({ nome: '', preco: '', descricao: '', imagem: 'https://via.placeholder.com/150' });
  };

  return (
    <div className="App">
      <h1>Catálogo de Produtos</h1>

      {}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nome"
          placeholder="Nome do produto"
          value={novoProduto.nome}
          onChange={handleInputChange}
          required
        />
        <input
          type="number"
          name="preco"
          placeholder="Preço"
          value={novoProduto.preco}
          onChange={handleInputChange}
          required
        />
        <textarea
          name="descricao"
          placeholder="Descrição"
          value={novoProduto.descricao}
          onChange={handleInputChange}
          required
        />
        <input
          type="text"
          name="imagem"
          placeholder="URL da imagem (opcional)"
          value={novoProduto.imagem}
          onChange={handleInputChange}
        />
        <button type="submit">Adicionar Produto</button>
      </form>

      {}
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="produtos-grid">
          {produtos.map((produto) => (
            <ProdutoCard
              key={produto.id}
              nome={produto.nome}
              preco={produto.preco}
              descricao={produto.descricao}
              imagem={produto.imagem}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;