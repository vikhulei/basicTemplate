import { createGlobalStyle } from "styled-components";
import { COLORS } from "./Colors";

const GlobalStyles = createGlobalStyle`

  /* =========================
     BASIC RESET
  ========================= */

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    margin: 0;
    padding: 0;
    min-height: 100vh;
  }


  /* =========================
     GLOBAL TYPOGRAPHY & COLOURS
  ========================= */

  body {
    font-family: 'Inter', Arial, Helvetica, sans-serif;
    font-size: 16px;
    line-height: 1.5;

    background-color: ${COLORS.bgMain};
    color: ${COLORS.textPrimary};
  }


  /* =========================
     HEADINGS & PARAGRAPHS
  ========================= */

  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p {
    margin: 0;
  }


  /* =========================
     LISTS
  ========================= */

  ul,
  ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }


  /* =========================
     LINKS
  ========================= */

  a {
    color: inherit;
    text-decoration: none;
  }


  /* =========================
     FORM ELEMENTS
  ========================= */

  button,
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }

  button:not(:disabled) {
    cursor: pointer;
  }

  button:disabled {
    cursor: not-allowed;
  }


  /* =========================
     MEDIA ELEMENTS
  ========================= */

  img,
  video,
  svg {
    display: block;
    max-width: 100%;
  }

  img,
  video {
    height: auto;
  }


  /* =========================
     ACCESSIBILITY
  ========================= */

  :focus-visible {
    outline: 2px solid ${COLORS.elementPrimary};
    outline-offset: 3px;
  }

`;

export default GlobalStyles;