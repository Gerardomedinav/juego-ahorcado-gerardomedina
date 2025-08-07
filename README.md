# React + TypeScript + Vite

# 🎮 Juego del Ahorcado - React + Vite

Una aplicación web interactiva del clásico juego del ahorcado, desarrollada con **React** y **Vite**. El objetivo es adivinar una palabra secreta, letra por letra, antes de que se agoten los intentos permitidos.

![Captura del juego](ahorcado_demo.png)

## 🚀 Especificaciones Técnicas

- ⚛️ **Framework:** React 18+ con Vite para desarrollo rápido.
- 💡 **Lógica de juego:** Manejo de intentos, detección de victoria y derrota, generación de palabra aleatoria.
- 🎯 **Componentes personalizados:**
  - `HangImgen`: Muestra imágenes progresivas del ahorcado según los intentos.
  - `letters`: Conjunto de letras disponibles para adivinar.
  - `getRandomWord`: Función que genera una palabra aleatoria.

## 🧠 Funcionalidades Principales

- Uso de **hooks nativos** de React (`useState`, `useEffect`) para manejar:
  - Estado de la palabra secreta.
  - Letras adivinadas.
  - Condiciones de victoria o derrota.
  - Reinicio del juego.
- Importación y reutilización de **módulos locales** y **recursos estáticos** (imágenes, helpers).
- Interfaz dinámica y responsiva.
- Validaciones para evitar seguir jugando una vez terminado el juego.

## 📁 Estructura de Archivos

```
src/
├── App.tsx              # Componente principal del juego
├── App.css              # Estilos globales
├── components/
│   └── HangImgen.tsx    # Componente visual del ahorcado
├── helpers/
│   ├── getRandomWord.ts # Función para seleccionar palabra
│   └── letters.ts       # Arreglo de letras
└── assets/
    └── img/
        └── ahorcado.png # Imagen inicial del ahorcado
```

## 🖱️ Instrucciones de Uso

1. Cloná el repositorio o descargá los archivos.
2. Instalá las dependencias:
   ```bash
   npm install
   ```
3. Ejecutá la app en modo desarrollo:
   ```bash
   npm run dev
   ```
4. Abrí el navegador en [http://localhost:5173](http://localhost:5173).



---




## 🌐 Demo en línea

Podés jugar directamente en:  
🔗 [https://juego-ahorcado-gerardomedina.netlify.app/](https://juego-ahorcado-gerardomedina.netlify.app/)
