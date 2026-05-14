import { createGlobalStyle } from "styled-components";


const GlobalStyles = createGlobalStyle`

    * {
        padding: 0;
        margin: 0;
        box-sizing: border-box;
        text-decoration: none;
    }

    :root {
        --clr-neutral-white: #f4f4f4;
        --clr-neutral-black: #121212;

    }
`

export default GlobalStyles