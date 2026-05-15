import { A } from "@solidjs/router";
import { For } from "solid-js";

import ProductGrid from "../../components/ProductGrid/ProductGrid";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import WhatsAppButton from "../../components/WhatsAppButton/WhatsAppButton";
import { categories } from "../../data/categories";

import "./Home.css";

function Home() {
  const featuredCategories = categories.filter(
    (category) => category.id !== "todos"
  );

  const categoryImages = {
    zapatillas:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    casuales:
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=80",
    formales:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=80",
    sandalias:
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80",
    botines:
      "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?auto=format&fit=crop&w=900&q=80",
    ninos:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=80",
  };

  return (
    <div class="home">
      <section class="home-hero">
        <div class="home-hero__container">
          <div class="home-hero__content fade-up">
            <span class="home-hero__label">Nueva colección disponible</span>

            <h1>Calzado cómodo y moderno para cada ocasión</h1>

            <p>
              Encuentra zapatillas, zapatos casuales, formales, sandalias y
              botines. Consulta tallas, colores y disponibilidad directamente
              por WhatsApp.
            </p>

            <div class="home-hero__actions">
              <A href="/productos" class="btn btn-secondary">
                Ver calzado
              </A>

              <WhatsAppButton>Consultar por WhatsApp</WhatsAppButton>
            </div>
          </div>

          <div class="home-hero__image fade-up">
            <img
              src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80"
              alt="Calzado moderno"
            />

            <div class="home-hero__card">
              <strong>Desde S/ 55.00</strong>
              <span>Modelos seleccionados</span>
            </div>
          </div>
        </div>
      </section>

      <section class="home-categories section-padding">
        <div class="page-container">
          <SectionTitle
            label="Categorías"
            title="Compra por tipo de calzado"
            description="Encuentra rápidamente zapatillas, zapatos casuales, formales, sandalias, botines y modelos para niños."
            center
          />

          <div class="home-categories__grid">
            <For each={featuredCategories}>
              {(category) => (
                <A
                  href={`/productos/categoria/${category.id}`}
                  class="home-categories__card"
                >
                  <img
                    src={categoryImages[category.id]}
                    alt={category.nombre}
                  />

                  <div class="home-categories__overlay">
                    <h3>{category.nombre}</h3>
                    <span>Ver modelos</span>
                  </div>
                </A>
              )}
            </For>
          </div>
        </div>
      </section>

      <section class="home-products section-padding">
        <div class="page-container">
          <div class="home-products__header">
            <SectionTitle
              label="Destacados"
              title="Modelos recomendados"
              description="Una selección de calzado popular para uso diario, oficina, eventos, salidas casuales y temporada."
            />

            <A href="/productos" class="home-products__link">
              Ver catálogo completo
            </A>
          </div>

          <ProductGrid onlyFeatured hideFilters />
        </div>
      </section>

      <section class="home-benefits section-padding">
        <div class="page-container">
          <SectionTitle
            label="Beneficios"
            title="Compra con atención personalizada"
            description="Consulta tallas, colores, disponibilidad y entrega directamente con un vendedor antes de realizar tu pedido."
            center
          />

          <div class="home-benefits__grid">
            <div class="home-benefits__item">
              <span>01</span>
              <h3>Consulta de tallas</h3>
              <p>
                Revisa las tallas disponibles y confirma por WhatsApp antes de
                separar tu modelo.
              </p>
            </div>

            <div class="home-benefits__item">
              <span>02</span>
              <h3>Modelos variados</h3>
              <p>
                Encuentra calzado para dama, caballero, niños y opciones
                unisex.
              </p>
            </div>

            <div class="home-benefits__item">
              <span>03</span>
              <h3>Atención directa</h3>
              <p>
                Coordina precio, color, forma de pago, recojo o entrega por
                WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;