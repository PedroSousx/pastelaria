export default function Home() {
  const descontos = [
    {
      nome: "Carne com Queijo",
      descricao: "Carne temperada, muçarela e orégano.",
      preco: 12.9,
      precoAntigo: 17.9,
      imagem: "/pasteis/pastel.png",
    },
    {
      nome: "Frango Cremoso",
      descricao: "Frango desfiado com catupiry.",
      preco: 11.9,
      precoAntigo: 16.9,
      imagem: "/pasteis/pastel.png",
    },
    {
      nome: "Calabresa Crocante",
      descricao: "Calabresa defumada e cebola roxa.",
      preco: 10.9,
      precoAntigo: 15.9,
      imagem: "/pasteis/pastel.png",
    },
  ];

  return (
    <div className="page">
      <nav className="topbar">
        <div className="brand">
          <span className="brand-mark">PP</span>
          <div>
            <p className="brand-title">Pastelaria do Pedrão</p>
            <p className="brand-sub">Massa crocante, recheio farto.</p>
          </div>
        </div>
        <div className="topbar-links">
          <a href="#descontos">Descontos</a>
          <a href="#sobre">Sobre</a>
          <a href="#localizacao">Localização</a>
          <a className="nav-link" href="/pasteis">
            Cardápio
          </a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <div>
            <p className="eyebrow">Semana do pastel</p>
            <h1 className="hero-title">Descontos que estalam na primeira mordida</h1>
            <p className="hero-text">
              Promoções especiais para os sabores mais pedidos. Só hoje, só na
              nossa chapa!
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/pasteis">
                Cardápio completo
              </a>
              <a className="btn btn-ghost" href="#descontos">
                Ver descontos
              </a>
            </div>
          </div>
          <div className="hero-card">
            <p className="hero-card-title">Combo crocância</p>
            <p className="hero-card-price">2 pastéis + caldo de cana por R$ 22,90</p>
            <div className="hero-card-highlights">
              <span>Massa leve</span>
              <span>Recheio artesanal</span>
              <span>Atendimento rápido</span>
            </div>
          </div>
        </div>
      </header>

      <section id="descontos" className="section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Pastéis com desconto</p>
            <h2 className="section-title">Destaques da semana</h2>
          </div>
          <span className="section-tag">Economize até 30%</span>
        </div>

        <div className="grid">
          {descontos.map((pastel) => (
            <article key={pastel.nome} className="card">
              <div className="card-image">
                <img className="pastel-photo" src={pastel.imagem} alt={pastel.nome} />
                <span className="badge">Desconto</span>
              </div>
              <div className="card-body">
                <h3>{pastel.nome}</h3>
                <p>{pastel.descricao}</p>
                <div className="price-row">
                  <span className="price">R$ {pastel.preco.toFixed(2)}</span>
                  <span className="price-old">R$ {pastel.precoAntigo.toFixed(2)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section info">
        <div>
          <h2 className="section-title">Feito na hora, do jeitinho certo</h2>
          <p className="hero-text">
            Massas preparadas diariamente, recheios frescos e aquela crocância
            que só quem ama pastel entende.
          </p>
        </div>
        <div className="info-list">
          <div>
            <h3>Entrega rápida</h3>
            <p>Retire em 15 minutos ou peça pelo delivery.</p>
          </div>
          <div>
            <h3>Sabores clássicos e especiais</h3>
            <p>Do tradicional ao gourmet, sempre com porções generosas.</p>
          </div>
          <div>
            <h3>Caldo de cana gelado</h3>
            <p>O par perfeito para acompanhar o seu pastel.</p>
          </div>
        </div>
      </section>

      <section id="sobre" className="section about">
        <div>
          <p className="eyebrow">Sobre a casa</p>
          <h2 className="section-title">Tradição de bairro, sabor de família</h2>
          <p className="hero-text">
            Há mais de 10 anos servindo pastéis sequinhos, recheados na medida e
            preparados na hora. Aqui tudo é feito com cuidado, como se fosse pra
            nossa própria mesa.
          </p>
        </div>
        <div className="about-card">
          <h3>Nosso diferencial</h3>
          <p>
            Massa artesanal, fritura limpa e ingredientes fresquinhos comprados
            diariamente.
          </p>
        </div>
      </section>

      <section id="localizacao" className="section location">
        <div>
          <p className="eyebrow">Localização</p>
          <h2 className="section-title">Estamos pertinho de você</h2>
          <p className="hero-text">
            Rua das Delícias, 123 — Centro. Atendimento de segunda a domingo,
            das 10h às 22h.
          </p>
        </div>
        <div className="location-card">
          <p className="location-title">Pastelaria do Pedrão</p>
          <p>Rua das Delícias, 123</p>
          <p>Centro — São Paulo, SP</p>
          <p>Telefone: (11) 99999-0000</p>
        </div>
      </section>
    </div>
  );
}

