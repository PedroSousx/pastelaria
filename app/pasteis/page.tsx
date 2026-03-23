const pasteis = [
  {
    nome: "Carne com Queijo",
    descricao: "Carne temperada, muçarela e orégano.",
    preco: 17.9,
    imagem: "/pasteis/pastel.png",
    esgotado: false,
  },
  {
    nome: "Frango Cremoso",
    descricao: "Frango desfiado com catupiry.",
    preco: 16.9,
    imagem: "/pasteis/pastel.png",
    esgotado: false,
  },
  {
    nome: "Calabresa Crocante",
    descricao: "Calabresa defumada e cebola roxa.",
    preco: 15.9,
    imagem: "/pasteis/pastel.png",
    esgotado: false,
  },
  {
    nome: "Palmito Especial",
    descricao: "Palmito macio com ervas finas.",
    preco: 18.5,
    imagem: "/pasteis/pastel.png",
    esgotado: true,
  },
  {
    nome: "Romeu e Julieta",
    descricao: "Goiabada artesanal e queijo minas.",
    preco: 14.9,
    imagem: "/pasteis/pastel.png",
    esgotado: false,
  },
  {
    nome: "Vegetariano da Horta",
    descricao: "Abobrinha, tomate, queijo e manjericão.",
    preco: 16.5,
    imagem: "/pasteis/pastel.png",
    esgotado: true,
  },
  {
    nome: "Camarão na Brasa",
    descricao: "Camarão, requeijão e toque cítrico.",
    preco: 22.9,
    imagem: "/pasteis/pastel.png",
    esgotado: false,
  },
  {
    nome: "Doce de Banana",
    descricao: "Banana caramelizada e canela.",
    preco: 13.5,
    imagem: "/pasteis/pastel.png",
    esgotado: false,
  },
];

export default function PasteisPage() {
  return (
    <div className="page">
      <header className="hero hero-small">
        <nav className="nav">
          <div className="brand">
            <span className="brand-mark">PP</span>
            <div>
              <p className="brand-title">Pastelaria do Pedrão</p>
              <p className="brand-sub">Cardápio completo</p>
            </div>
          </div>
          <a className="nav-link" href="/">
            Ver descontos
          </a>
        </nav>
        <div className="hero-content">
          <div>
            <p className="eyebrow">Todos os sabores</p>
            <h1 className="hero-title">Pastéis para cada momento do dia</h1>
            <p className="hero-text">
              Escolha seu favorito e peça no balcão ou pelo delivery.
            </p>
          </div>
          <div className="hero-card">
            <p className="hero-card-title">Horário de funcionamento</p>
            <p className="hero-card-price">Seg a Dom • 10h às 22h</p>
            <div className="hero-card-highlights">
              <span>Retirada rápida</span>
              <span>Combos especiais</span>
              <span>Pix ou cartão</span>
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Cardápio completo</p>
            <h2 className="section-title">Todos os pastéis</h2>
          </div>
          <span className="section-tag">8 sabores</span>
        </div>

        <div className="grid">
          {pasteis.map((pastel) => (
            <article
              key={pastel.nome}
              className={`card ${pastel.esgotado ? "card-sold-out" : ""}`}
            >
              <div className="card-image">
                <img
                  src={pastel.imagem}
                  className={pastel.esgotado ? "sold-out-image pastel-photo" : "pastel-photo"} alt={pastel.nome}
                  className={pastel.esgotado ? "sold-out-image" : ""}
                />
                {pastel.esgotado && <span className="sold-out">Esgotado</span>}
              </div>
              <div className="card-body">
                <h3>{pastel.nome}</h3>
                <p>{pastel.descricao}</p>
                <div className="price-row">
                  <span className="price">R$ {pastel.preco.toFixed(2)}</span>
                  {!pastel.esgotado && (
                    <span className="price-note">Disponível agora</span>
                  )}
                  {pastel.esgotado && (
                    <span className="price-note">Volta em breve</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

