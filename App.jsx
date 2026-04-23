import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>PetJu</h1>
        <nav>
          <a href="#inicio">Início</a>
          <a href="#servicos">Serviços</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div>
          <h2>Cuidando do seu melhor amigo</h2>
          <p>
            Banho, tosa, consultas e muito carinho para o seu pet.
          </p>
          <button>Agendar agora</button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600"
          alt="Cachorro"
        />
      </section>

      <section className="servicos" id="servicos">
        <h2>Nossos Serviços</h2>
        <div className="cards">
          <div className="card">
            <h3>Banho</h3>
            <p>Banho completo com produtos especiais para seu pet.</p>
          </div>

          <div className="card">
            <h3>Tosa</h3>
            <p>Tosa higiênica e personalizada com muito cuidado.</p>
          </div>

          <div className="card">
            <h3>Consulta</h3>
            <p>Atendimento para manter a saúde do seu animal em dia.</p>
          </div>
        </div>
      </section>

      <section className="contato" id="contato">
        <h2>Fale Conosco</h2>
        <form className="form">
          <input type="text" placeholder="Seu nome" />
          <input type="email" placeholder="Seu e-mail" />
          <textarea placeholder="Digite sua mensagem"></textarea>
          <button type="submit">Enviar</button>
        </form>
      </section>

      <footer className="footer">
        <p>© 2026 PetJu - Todos os direitos reservados</p>
      </footer>
    </div>
  );
}

export default App;