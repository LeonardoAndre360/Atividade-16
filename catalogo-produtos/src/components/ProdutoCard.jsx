function ProdutoCard({ nome, preco, descricao, imagem }) {
  const precoNumerico = Number(preco);
  return (
    <div className="produto-card">
      <img src={imagem} alt={nome} />
      <h2>{nome}</h2>
      <p>Preço: R$ {precoNumerico.toFixed(2)}</p>
      <p>{descricao}</p>
    </div>
  );
}

export default ProdutoCard;