import { A } from "@solidjs/router";

import SectionTitle from "../../components/SectionTitle/SectionTitle";
import WhatsAppButton from "../../components/WhatsAppButton/WhatsAppButton";
import { createSizeGuideWhatsAppLink } from "../../utils/whatsapp";

import "./SizeGuide.css";

function SizeGuide() {
  return (
    <section class="size-guide section-padding">
      <div class="page-container">
        <SectionTitle
          label="Guía de tallas"
          title="Encuentra tu talla ideal"
          description="Antes de consultar un modelo, revisa cómo medir tu pie y compara la medida con nuestra tabla referencial."
          center
        />

        <div class="size-guide__hero">
          <div class="size-guide__content">
            <h2>¿Cómo medir tu pie?</h2>

            <p>
              Coloca tu pie sobre una hoja, marca desde el talón hasta el dedo
              más largo y mide la distancia en centímetros. Luego compara esa
              medida con la tabla de tallas.
            </p>

            <div class="size-guide__steps">
              <div>
                <span>01</span>
                <p>Apoya el pie sobre una hoja en el piso.</p>
              </div>

              <div>
                <span>02</span>
                <p>Marca el talón y la punta del dedo más largo.</p>
              </div>

              <div>
                <span>03</span>
                <p>Mide la distancia y revisa la tabla.</p>
              </div>
            </div>
          </div>

          <div class="size-guide__image">
            <img
              src="https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=80"
              alt="Guía de tallas de calzado"
            />
          </div>
        </div>

        <div class="size-guide__table-box">
          <h2>Tabla referencial de tallas</h2>

          <div class="size-guide__table-wrapper">
            <table class="size-guide__table">
              <thead>
                <tr>
                  <th>Medida del pie</th>
                  <th>Talla sugerida</th>
                  <th>Recomendación</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>22.5 cm</td>
                  <td>35</td>
                  <td>Ideal para pie pequeño</td>
                </tr>

                <tr>
                  <td>23 cm</td>
                  <td>36</td>
                  <td>Horma estándar</td>
                </tr>

                <tr>
                  <td>24 cm</td>
                  <td>37</td>
                  <td>Horma estándar</td>
                </tr>

                <tr>
                  <td>24.5 cm</td>
                  <td>38</td>
                  <td>Consulta si el modelo es ajustado</td>
                </tr>

                <tr>
                  <td>25.5 cm</td>
                  <td>39</td>
                  <td>Horma estándar</td>
                </tr>

                <tr>
                  <td>26 cm</td>
                  <td>40</td>
                  <td>Horma estándar</td>
                </tr>

                <tr>
                  <td>27 cm</td>
                  <td>41</td>
                  <td>Consulta disponibilidad</td>
                </tr>

                <tr>
                  <td>27.5 cm</td>
                  <td>42</td>
                  <td>Consulta disponibilidad</td>
                </tr>

                <tr>
                  <td>28 cm</td>
                  <td>43</td>
                  <td>Consulta disponibilidad</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="size-guide__tips">
          <div>
            <h3>Consejos antes de pedir</h3>

            <ul>
              <li>Mide ambos pies y usa la medida del pie más grande.</li>
              <li>Si estás entre dos tallas, consulta la horma del modelo.</li>
              <li>Pregunta por disponibilidad de talla y color antes de separar.</li>
              <li>Algunos modelos pueden venir más grandes o más ajustados.</li>
            </ul>
          </div>

          <div class="size-guide__contact">
            <h3>¿No sabes qué talla elegir?</h3>
            <p>
              Escríbenos por WhatsApp y te ayudamos a elegir la talla adecuada
              según el modelo que te interesa.
            </p>

            <a
              href={createSizeGuideWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-whatsapp"
            >
              Consultar mi talla
            </a>
          </div>
        </div>

        <div class="size-guide__actions">
          <A href="/productos" class="btn btn-secondary">
            Ver catálogo
          </A>

          <WhatsAppButton>Hablar con un vendedor</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

export default SizeGuide;