# Case para seleção de Monitores

Um desenvolvedor está trabalhando em um projeto que envolve a criação de uma
página web com interações dinâmicas usando HTML, CSS e JavaScript. Ele deseja
implementar uma funcionalidade que permita aos usuários alternar entre dois modos
de exibição: claro e escuro. Considere a seguinte estrutura HTML:

### Explique detalhadamente como você implementaria a funcionalidade de alternância entre os modos claro e escuro. Descreva:

> Passo 1- Pensando em semântica eu utilizaria data-theme no html;

```HTML
<html lang="en" data-theme="dark">
```

> Passo 2- criaria dois roots, um root padrão e claro e um root escudo, já pensando na escalabilidade. Utilizaria as escolhas das cores nas tag, id e classes através do var();

```CSS
:root,
:root[data-theme="dark"] {
  --primary-color: #f0f0f0;
  --primary-bg-color: #111217;
}

:root[data-theme="light"] {
  --primary-color: #0b0b0f;
  --primary-bg-color: #e9e9e9;
}

h1,
p {
  color: var(--primary-color);
}
```

> Passo 3 -depois no JavaScrip capturaria o atributo data-theme através do document.documentElement e guardaria em uma variável, bem como o botão.

```JS
const rootHtml = document.documentElement;
const buttonTheme = document.getElementById("toggle-btn");
```

> Passo 4- Em seguida criaria uma função que mudaria o data-theme do html com condição if/else;

```JS
function changeTheme() {
  if (rootHtml.getAttribute("data-theme") === "dark") {
    rootHtml.setAttribute("data-theme", "light");
  } else {
    rootHtml.setAttribute("data-theme", "dark");
  }
}
//Escuta no click do botão
buttonTheme.addEventListener("click", changeTheme);
```

### 1. A estratégia de uso do CSS para definir os estilos dos modos claro e escuro.

> A escolha foi o uso de :root pela escalabilidade não só do modo escuro/claro, mas em ajuste de cor e outros parâmetros num geral.

### 2. A lógica em JavaScript para alternar entre esses modos quando o botão de alternância for acionado.

> A lógica foi alterar o atributo que coloquei no html (data-theme), através de uma função e atribui essa função no evento de escuta de click no botão(addEventListener).

### 3. Justifique por que a abordagem que você escolheu é eficaz para implementar a alternância entre modos claro e escuro. Explique como essa abordagem ajuda a manter a separação de responsabilidades entre HTML, CSS e JavaScript, detalhando como cada um desses elementos contribui para o funcionamento da solução.

> Na abordagem que utilizei eu pensei em semântica de HTML com o data-theme na tag html, definição de roots escuro e claro, pensando em escalabilidade e evento de escuda no botão, separando as responsabilidades em cada elemento.

### Dê exemplos de código e justifique as escolhas feitas, considerando a manutenibilidade e a experiência do usuário.

> HTML

```HTML
<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Modo de Exibição Claro/Escuro</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header>
      <h1>Minha Página Web</h1>
      <button id="toggle-btn">Alternar Modo</button>
    </header>
    <main>
      <p>Bem-vindo à minha página web!</p>
    </main>

    <script src="script.js"></script>
  </body>
</html>
```

> CSS

```CSS
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root,
:root[data-theme="dark"] {
  --primary-color: #f0f0f0;
  --primary-bg-color: #111217;
}

:root[data-theme="light"] {
  --primary-color: #0b0b0f;
  --primary-bg-color: #e9e9e9;
}

body {
  padding: 50px;
  width: 100vw;
  height: 100vh;
  background-color: var(--primary-bg-color);
}

main,
header {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 16px;
}

h1,
p {
  color: var(--primary-color);
}
```

> JS

```JS
const rootHtml = document.documentElement;
const buttonTheme = document.getElementById("toggle-btn");

function changeTheme() {
  if (rootHtml.getAttribute("data-theme") === "dark") {
    rootHtml.setAttribute("data-theme", "light");
  } else {
    rootHtml.setAttribute("data-theme", "dark");
  }
}

buttonTheme.addEventListener("click", changeTheme);
```
