# README - Alterações Realizadas no Projeto

## Alunos

- Adriano de Oliveira Agostinho
- Jussara de Jesus Andrade

---

# Objetivo da Atividade

Evoluir o projeto original em React Native + Expo + NestJS, adicionando gerenciamento de Roles (Perfis) e associação de Roles aos usuários.

---

# 1. Arquivos Criados e Propósito

## Front-end

### `src/services/role.service.ts`

Arquivo criado para comunicação com a API de Roles.

Funções implementadas:

- listar roles
- criar role
- editar role
- excluir role

---

### `src/pages/Roles.tsx`

Tela principal de gerenciamento de roles.

Responsável por:

- consultar roles na API
- armazenar lista em estado
- renderizar vários `RoleListItem`
- navegar para cadastro de nova role
- atualizar lista após edição/exclusão

---

### `src/components/RoleListItem.tsx`

Componente reutilizável responsável por renderizar uma cada role dentro da lista.

Exibe:

- id
- nome
- descrição
- botão editar
- botão excluir

Utilizado pela tela `Roles.tsx`.

---

### `src/pages/Role.tsx`

Tela criada para cadastro e edição de roles.

Campos:

- nome
- descrição

---

# 2. Arquivos Editados, Alterações e Propósito

### `App.tsx`

Foram adicionadas novas rotas:

- roles
- role

Objetivo:

Permitir navegação entre telas de usuários e roles.

---

### `src/pages/Home.tsx`

Foi adicionado novo ícone no topo da tela principal.

Ícone utilizado:

- shield-outline

Objetivo:

Abrir a lista de roles.

---

### `src/pages/User.tsx`

Arquivo alterado para permitir associação de roles ao usuário.

Alterações:

- carregamento das roles disponíveis
- seleção de uma ou mais roles
- salvar roles no usuário
- scroll vertical para telas menores

Objetivo:

Relacionar usuários com perfis.

---

# 3. Como Executar o Programa

## Backend

Entrar na pasta do backend:

```bash
npm install
npm run start
```

API será iniciada na porta:

```text
http://localhost:3030
```

Swagger:

```text
http://localhost:3030/docs
```

---

## Front-end

Entrar na pasta do projeto mobile:

```bash
npm install
npx expo start
```

---

## Importante

Nos arquivos abaixo, alterar o IP para o IP local da máquina que está executando o backend:

```text
src/services/auth.service.ts
src/services/user.service.ts
src/services/role.service.ts
```

Exemplo:

```ts
http://192.168.0.10:3030
```

Se estiver usando emulador ou celular, o IP deve ser o da máquina local na rede.

---

Usuario inicial para logar no backend:
Usuario: uedsonreis
Senha: 123456

---

# 4. Funcionalidades Finais Entregues

- Login no sistema
- CRUD de usuários
- CRUD de roles
- Navegação entre usuários e roles
- Associação de múltiplas roles por usuário
- Interface mobile funcionando no Android Emulator

---

# Observação

Projeto desenvolvido com objetivo acadêmico e educacional.
