# Aurentric Platforms - Landing Page

Landing page corporativa oficial para **Aurentric Platforms**, la plataforma tecnológica matriz desarrolladora de ecosistemas de Inteligencia Artificial, Agentes autónomos para WhatsApp y Voz, y plataformas SaaS empresariales.

---

## 🚀 Plataformas Propietarias Integradas

- **Invox AI**: [https://invoxai.aurentric.com/](https://invoxai.aurentric.com/) - Facturación electrónica, inventario y gestión operativa inteligente.
- **MicroSystem**: [https://microsystem.aurentric.com/](https://microsystem.aurentric.com/) - Fintech integral de microcréditos, scoring y cobranza automatizada.

---

## 🛠️ Stack Tecnológico

- **React 19 + TypeScript + Vite**: Renderizado ultrarrápido y arquitectura basada en componentes.
- **Tailwind CSS v4**: Sistema de diseño dark tech, glassmorphism y responsive design.
- **Framer Motion**: Microinteracciones fluidas y animaciones de scroll.
- **Lucide Icons**: Iconografía moderna y consistente.
- **Canvas-Confetti**: Feedback interactivo al enviar cotizaciones.

---

## 🌐 Despliegue en Cloudflare Pages

Este proyecto genera una compilación estática (SPA) lista para **Cloudflare Pages**:

### Opción 1: Conexión Automática con Git (Recomendada)
1. Sube este repositorio a GitHub / GitLab.
2. En el panel de **Cloudflare Pages**, selecciona **Create a Project** > **Connect to Git**.
3. Configuración de Build:
   - **Framework Preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. ¡Listo! Cloudflare Pages desplegará y actualizará el sitio en cada `git push`.

### Opción 2: Despliegue Directo de Archivos
1. Ejecuta:
   ```bash
   npm run build
   ```
2. Arrastra directamente el contenido de la carpeta `dist/` a la sección de carga manual de **Cloudflare Pages**.

---

## 💻 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Generar build de producción
npm run build
```
