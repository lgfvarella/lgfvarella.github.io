# Portfólio — Luis Varella

[![Site](https://img.shields.io/badge/site-lgfvarella.github.io-00ADB5?style=flat-square)](https://lgfvarella.github.io/)
![Angular](https://img.shields.io/badge/Angular-22-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue?style=flat-square)](LICENSE)

Meu portfólio pessoal como engenheiro de software: uma página única que reúne quem eu sou, minhas habilidades, projetos em destaque, formação e formas de contato.

**🔗 https://lgfvarella.github.io/**

![Versão desktop no tema escuro](screenshots/desktop-escuro.png)

<p align="center">
  <img src="screenshots/desktop-claro.png" alt="Versão desktop no tema claro" width="68%">
  &nbsp;
  <img src="screenshots/mobile.png" alt="Versão mobile" width="22%">
</p>

## Funcionalidades

- **Página única** com navegação que acompanha o scroll e destaca a seção visível
- **Layout em duas colunas** no desktop (apresentação fixa à esquerda, conteúdo à direita) e coluna única no mobile, com títulos de seção fixos no topo
- **Tema claro e escuro**: segue a preferência do sistema na primeira visita e lembra a escolha depois
- **Projetos em destaque** com imagem, descrição, tecnologias e links para o código e o site no ar
- **Outros repositórios** carregados automaticamente da API do GitHub (ignora forks)
- **SEO e compartilhamento**: meta tags, Open Graph para prévia em redes sociais e dados estruturados (schema.org) para buscadores
- **Acessibilidade**: HTML semântico, link "pular para o conteúdo", foco visível e respeito a `prefers-reduced-motion`

## Tecnologias

- [Angular 22](https://angular.dev) + TypeScript
- CSS puro com variáveis (sem framework de UI)
- [Bootstrap Icons](https://icons.getbootstrap.com)
- [API do GitHub](https://docs.github.com/rest/repos/repos#list-repositories-for-a-user) para listar os repositórios
- Hospedagem no **GitHub Pages**, servindo a pasta `docs/`

## Como executar

Pré-requisitos: **Node.js 22.22+, 24.15+ ou 26+** e npm.

```bash
# clonar o repositório
git clone https://github.com/lgfvarella/lgfvarella.github.io.git
cd lgfvarella.github.io

# instalar as dependências
npm install

# rodar em modo de desenvolvimento (http://localhost:4200)
npm start
```

> Se alterar o `angular.json`, reinicie o `npm start`: o servidor de desenvolvimento não relê esse arquivo sozinho.

## Editando o conteúdo

Todo o conteúdo do site fica em um único arquivo: [`src/app/data/profile.ts`](src/app/data/profile.ts).

| O que mudar | Onde |
|---|---|
| Nome, cargo, frase de apresentação, e-mail | `PROFILE` |
| Links de redes sociais | `SOCIALS` |
| Habilidades (por grupo) | `SKILLS` |
| Projetos em destaque | `FEATURED_PROJECTS` (imagens em `src/assets/`) |
| Formação | `EDUCATION` |
| Texto do "Sobre" | [`about.component.html`](src/app/components/about/about.component.html) |
| Currículo em PDF | substitua `src/assets/Profile.pdf` |

## Estrutura

```
src/
├── app/
│   ├── components/      # sidebar, about, skills, projects, project-card, education, contact
│   ├── core/            # serviços: tema claro/escuro e API do GitHub
│   └── data/profile.ts  # conteúdo do site
├── assets/              # imagens dos projetos e currículo
├── index.html           # meta tags, SEO e script do tema
└── styles.css           # tokens de cor (claro/escuro) e estilos globais
```

## Deploy

O GitHub Pages publica a pasta `docs/` da branch `main` na raiz de https://lgfvarella.github.io/ (o repositório se chama `lgfvarella.github.io`). O endereço antigo `/portifolio/` redireciona para a raiz. Para publicar uma nova versão:

```bash
npm run deploy   # gera o build de produção em docs/
git add -A
git commit -m "Atualiza portfólio"
git push
```

## Autor

**Luis Gusstavo Fé Varella**

<a href="mailto:lgfvarella@gmail.com">
  <img src="https://img.shields.io/badge/Gmail-ff0000?logo=gmail&logoColor=white&style=for-the-badge" alt="Gmail">
</a>
<a href="https://www.linkedin.com/in/lgvarelladevs/">
  <img src="https://img.shields.io/badge/LinkedIn-0A66C2?logo=linkedin&logoColor=white&style=for-the-badge" alt="LinkedIn">
</a>
<a href="https://wa.me/5562998534001" target="_blank">
  <img src="https://img.shields.io/badge/WhatsApp-25D366?logo=whatsapp&logoColor=white&style=for-the-badge" alt="WhatsApp">
</a>

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE).
