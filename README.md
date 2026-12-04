# 📚 LibControl

O **LibControl** é uma aplicação web pensada para leitores que desejam **organizar sua biblioteca pessoal** e **registrar resenhas (reviews)** dos livros que já leram. O projeto une um back-end em **Java** a uma interface construída com **Angular**.

> ✅ **Status do projeto:** O LibControl já está disponível na web e em uso

🔗 Acesse a aplicação: [https://libcontrol-ui.vercel.app/reviews](https://libcontrol-ui.vercel.app/reviews)

🔗 Repositório: [Cordeiroovelha/Libcontrol-UI](https://github.com/Cordeiroovelha/Libcontrol-UI)

---

## ✨ Funcionalidades previstas

- [x] **Biblioteca pessoal:** consulta dos livros disponíveis e visualização de seus detalhes.
- [x] **Reviews:** cadastro, edição, listagem e exclusão de resenhas.
- [x] **Avaliações:** atribuição de notas às obras.
- [x] **Organização:** filtragem dos livros por categoria e avaliação.
- [x] **Dashboard:** estatísticas das reviews por categoria e nota.
- [x] **Cadastro e autenticação de usuários:** criação de conta, login e proteção das rotas privadas.
- [x] **Visual:** identidade visual aplicada ao catálogo e às páginas da aplicação.
- [ ] **Cadastro e gerenciamento completo dos livros pelo usuário:** fluxo completo para adicionar e administrar obras na biblioteca pessoal.
- [ ] **Busca avançada:** pesquisa por título, autor e outros filtros adicionais no acervo.
- [ ] **Versão pública estável:** refinamentos contínuos de usabilidade e experiência.

---

## 🛠 Tecnologias

| Camada | Tecnologia |
|--------|------------|
| **Back-end** | Java (Spring Boot) |
| **Front-end** | Angular 19 |
| **Build (backend)** | Maven |
| **Banco de dados** | TiDB |
| **Hospedagem do back-end** | Render |
| **Hospedagem do front-end** | Vercel |

O back-end segue uma estrutura em camadas (`domain/model`, `repository`, `service`, `resource`, `security`, `config`), típica de APIs REST com Spring.  
O front-end foi gerado com Angular CLI 19.2.0 e utiliza o servidor de desenvolvimento padrão do Angular (`ng serve`).

---

## 🚧 Status e roadmap

O projeto já possui uma versão publicada na web, com catálogo de livros, autenticação de usuários e fluxo completo de reviews.

**Pretensões futuras:**

- Ampliar as opções de busca e organização do acervo.
- Refinar a experiência de uso e o design da interface.
- Continuar aprimorando e estabilizando a versão pública.

---

## ☁️ Deploy

A aplicação utiliza a seguinte infraestrutura:

| Parte | Plataforma |
|-------|------------|
| Banco de dados | [TiDB](https://www.pingcap.com/tidb/) |
| API back-end | [Render](https://render.com/) |
| Interface front-end | [Vercel](https://vercel.com/) |

Front-end publicado: [libcontrol-ui.vercel.app/reviews](https://libcontrol-ui.vercel.app/reviews)

---

## 📁 Estrutura do repositório

```text
Libcontrol-UI/
├── BibliotecaControl/   # API back-end em Java (Spring Boot)
│   ├── src/main/java/br/edu/ifsp/web2/bibliotecacontrol/
│   └── pom.xml
└── LibControl-ui/       # Interface front-end em Angular
    ├── src/
    └── package.json
```

---

## 🚀 Como executar o projeto localmente

### Pré-requisitos

- **Java** (versão compatível com o `pom.xml` do backend)
- **Node.js** e **Angular CLI** (para o front-end)

### Back-end (Java)

```bash
# Na pasta BibliotecaControl
./mvnw spring-boot:run
```

### Front-end (Angular)

```bash
# Na pasta LibControl-ui
npm install
ng serve
```

Acesse `http://localhost:4200/` no navegador.

---

## 🤝 Contribuição

O projeto está em desenvolvimento e contribuições são bem-vindas. Sinta-se à vontade para abrir **issues** com sugestões, relatar problemas ou enviar **pull requests** com melhorias.

---

## 📁 Links de apoio para desenvolvimento

```bash
#doc do bootstrap
https://getbootstrap.com/

#fontes para referencia
https://fontawesome.com

#exemplos de designes html
https://onepagelove.com/
```

---

## 📄 Licença

Este projeto ainda não possui uma licença definida. Entre em contato com o mantenedor para mais informações.
