/** Home/catalog page: hero, search, category filters, featured items. */

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Code2, ShieldCheck, Download, Search } from "lucide-react";

import { api } from "../services/api";
import type { Category, Product } from "../types";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.products(), api.categories()])
      .then(([p, c]) => {
        setProducts(p);
        setCategories(c);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (!category || p.category_name === category) &&
          (!search ||
            `${p.name} ${p.short_description}`
              .toLowerCase()
              .includes(search.toLowerCase())),
      ),
    [products, category, search],
  );

  return (
    <>
      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy">
            <span className="hero-kicker">
              <span className="dot" />
              Recursos digitais para quem cria
            </span>

            <h1>
              Construa melhor.
              <br />
              <span>Desenvolva mais rápido.</span>
            </h1>

            <p>
              Templates, componentes e ferramentas cuidadosamente criados para
              acelerar seus projetos e liberar seu potencial criativo.
            </p>

            <a className="button primary" href="#catalog">
              Explorar produtos
              <ArrowRight size={17} />
            </a>

            <div className="hero-trust">
              <span>
                <ShieldCheck size={16} />
                Compra segura
              </span>

              <span>
                <Download size={16} />
                Produtos digitais
              </span>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-window">
              <div className="window-top">
                <i />
                <i />
                <i />
                <span>devstore / workspace</span>
              </div>

              <div className="code-art">
                <span className="code-blue">const</span> project = {"{"}
                <br />
                <span className="indent">
                  design: <span className="code-green">"beautiful"</span>,
                </span>
                <br />
                <span className="indent">
                  build: <span className="code-green">"faster"</span>,
                </span>
                <br />
                <span className="indent">
                  ideas: <span className="code-purple">Infinity</span>
                </span>
                <br />
                {"}"};<br />
                <br />
                <span className="code-blue">export default</span> project;
              </div>

              <div className="art-floating">
                <Code2 size={23} />
                <span>Build your next idea</span>
                <b>↗</b>
              </div>
            </div>

            <div className="hero-orb orb-one" />
            <div className="hero-orb orb-two" />
          </div>
        </div>
      </section>

      <section className="benefits container">
        <div>
          <span className="benefit-icon">
            <Code2 />
          </span>

          <div>
            <b>Feito para devs</b>
            <small>Recursos pensados para seu workflow</small>
          </div>
        </div>

        <div>
          <span className="benefit-icon">
            <ShieldCheck />
          </span>

          <div>
            <b>Checkout seguro</b>
            <small>Pagamento em ambiente de teste</small>
          </div>
        </div>

        <div>
          <span className="benefit-icon">
            <Download />
          </span>

          <div>
            <b>Digital e prático</b>
            <small>Sem frete, sem espera</small>
          </div>
        </div>
      </section>

      <section className="catalog-section container" id="catalog">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Marketplace</span>

            <h2>Recursos para sua próxima ideia</h2>

            <p>Explore nossa seleção de produtos digitais.</p>
          </div>

          <div className="search-box">
            <Search size={17} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar produtos..."
            />
          </div>
        </div>

        <div className="category-filters">
          <button
            className={!category ? "filter-active" : ""}
            onClick={() => setCategory("")}
          >
            Todos
          </button>

          {categories.map((c) => (
            <button
              key={c.id}
              className={category === c.name ? "filter-active" : ""}
              onClick={() => setCategory(c.name)}
            >
              {c.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-grid">
            {[1, 2, 3].map((n) => (
              <div className="skeleton" key={n} />
            ))}
          </div>
        ) : error ? (
          <div className="notice error">
            Não foi possível carregar o catálogo. Verifique se o backend está
            iniciado. {error}
          </div>
        ) : filtered.length ? (
          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search />

            <h3>Nenhum produto encontrado</h3>

            <p>Tente mudar a busca ou categoria.</p>
          </div>
        )}
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">Seu próximo projeto começa aqui</span>

            <h2>
              Menos tempo repetindo.
              <br />
              Mais tempo criando.
            </h2>
          </div>

          <a href="#catalog" className="button light">
            Descobrir recursos
            <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
