# A Coruña — 3D Open World (GTA-VI Edition)

Recreación interactiva 3D a escala real de **A Coruña** en Three.js (sin paso de compilación Node/npm), construida a partir de datos reales de **OpenStreetMap** (Fases 1, 2 y 3: 12.280+ edificios, 3.173 calles, 128 aparcamientos en superficie) y modelo digital de elevaciones **EU-DEM 25m**.

## Características principales
- **Arquitectura emblemática geolocalizada**: Palacio Municipal y Plaza de María Pita (con soportales reales y estatua de María Pita), Puerta Real, Galerías de La Marina, Casa Paredes, Autoridad Portuaria, Correos, Subdelegación del Gobierno, Teatro Colón, Teatro Rosalía de Castro, PALEXCO, Los Cantones Village, Real Club Náutico, Torre de Control Marítimo (*La H*), Hotel Finisterre, Complejo La Solana, Jardín de San Carlos, Hospital Militar, Museo Histórico Militar, Edificio de La Maestranza, Cuartel de Atocha, Torre de Hércules + Rosa dos Ventos, Punta Herminia (Caracola), Campos de Fútbol de la Torre y pitch & putt, Antigua Prisión Provincial, Aquarium Finisterrae, Domus (con *El Guerrero* de Botero), Estadio de Riazor, Mercado de San Agustín, Mercado de Plaza de Lugo, Colegiata de Santa María, Iglesia de Santiago, Iglesia de San Jorge, Iglesia de San Nicolás, Convento de Santo Domingo, Colegio Calasanz y Colegio Santa María del Mar.
- **64 tipologías de fachadas PBR** (8 *hero* + 56 paramétricas) con iluminación nocturna estocástica por ventana.
- **Entorno costero realista**: océano Atlántico animado, playas de Riazor, Orzán, Matadero y As Lapas, dársena excavada, pantalanes ligeros flotantes (*fingers*) y flota portuaria.
- **Editor integrado (`EDITOR (E)`)**:
  - Seleccionar, mover, rotar, ocultar/mostrar y exportar **cualquier landmark** o **cualquier edificio de la ciudad**.
  - Cambiar en vivo la tipología de fachada de cualquier edificio entre las **64 disponibles**.
  - **Rutas de coche y vuelo** con spline CatmullRom, reproducción, importación y exportación en JSON.
  - **Carga de cartografía propia** (GeoJSON / City JSON) interpolada sobre el terreno.
  - **Exportación completa** de la ciudad en JSON.
- **Minimapa interactivo**: haz click en cualquier punto del minimapa para teletransportarte.
- **Tres modos de exploración (`V`)**: Coche, A pie y Dron libre.

## Ejecución
- **Versión monolítica (1 archivo)**: abre `coruna-gta-vi-monolitico.html` directamente en cualquier navegador moderno (o sirve la carpeta con Python para usar `index.html`).
- **Versión modular**:
  ```bash
  python -m http.server 8766 --bind 127.0.0.1
  ```
  y abre `http://127.0.0.1:8766/index.html`.

## Controles
- `WASD` / Flechas: Mover / Conducir
- `Espacio`: Freno / Subir (en Dron)
- `Shift`: Turbo / Correr
- `V`: Cambiar modo (Coche / A pie / Dron libre)
- `E`: Abrir / cerrar Editor 3D
- `Ratón`: Orientar cámara
