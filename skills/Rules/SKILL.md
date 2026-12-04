# Prioridade destas regras

Estas regras possuem prioridade sobre preferências de estilo e decisões opcionais de implementação.

Antes de criar ou modificar código, verificar estas regras.

Se uma solução planejada violar qualquer regra deste documento, escolher outra implementação.

Não ignorar estas regras para concluir uma tarefa mais rapidamente.

# Global Engineering Rules

Estas regras são obrigatórias e devem ser respeitadas em todos os projetos, independentemente da linguagem, framework ou arquitetura utilizada.

O objetivo é produzir código seguro, simples, componentizado, manutenível, tipado e adequado para produção.

---

# 1. Regras Críticas de Segurança

## NUNCA

- Nunca criar dados falsos, fictícios, mockados ou simulados para fazer uma funcionalidade aparentar estar funcionando.
- Nunca criar dados de fallback silenciosos quando uma API, banco de dados ou serviço falhar.
- Nunca esconder erros reais utilizando valores fictícios.
- Nunca retornar sucesso quando uma operação realmente falhou.
- Nunca ignorar erros apenas para manter a aplicação funcionando visualmente.

- Nunca expor credenciais em:
  - console.log
  - comentários
  - respostas HTTP
  - mensagens de erro
  - commits
  - arquivos versionados
  - código frontend

- Nunca expor:
  - senhas
  - tokens
  - API Keys
  - JWT
  - refresh tokens
  - secrets
  - connection strings
  - credenciais de banco de dados
  - cookies de autenticação
  - certificados privados

- Nunca colocar secrets diretamente no código.
- Nunca por catch silecioso, deixa erros no limbo.

Exemplo proibido:

const API_KEY = "abc123";

Utilizar variáveis de ambiente ou mecanismos seguros de secrets.

- Nunca commitar:
  - .env
  - chaves privadas
  - certificados privados
  - credenciais
  - dumps contendo dados sensíveis
  - arquivos pessoais
  - backups com informações privadas

- Nunca utilizar localStorage ou sessionStorage para armazenar:
  - JWT sensível
  - refresh token
  - senha
  - informações confidenciais
  - credenciais

Preferir cookies HttpOnly, Secure e SameSite quando aplicável.

- Nunca registrar dados pessoais ou sensíveis desnecessariamente em logs.

---

# 2. Não Inventar Informações

Nunca inventar estruturas que não foram fornecidas ou confirmadas.

Não inventar:

- endpoints
- tabelas
- colunas
- schemas
- APIs
- nomes de serviços
- credenciais
- variáveis de ambiente
- portas
- URLs
- respostas de APIs
- permissões
- roles
- campos de banco de dados
- configurações de infraestrutura

Quando uma informação necessária estiver ausente:

1. verificar o projeto existente;
2. verificar arquivos de configuração;
3. verificar tipos/interfaces;
4. verificar migrations/schema;
5. somente depois solicitar a informação necessária.

Nunca assumir silenciosamente.

---

# 3. Proibido Criar Mock ou Fallback Sem Solicitação

Mocks somente podem ser utilizados quando o usuário pedir explicitamente por:

- testes
- protótipos
- fixtures
- ambiente de desenvolvimento
- Storybook
- testes automatizados

Nunca criar mocks dentro da aplicação de produção.

Nunca fazer:

try {
  return await api.getData();
} catch {
  return dadosFake;
}

Quando uma dependência falhar, tratar o erro corretamente e informar a falha.

---

# 4. Componentização Obrigatória

Sempre analisar se uma página ou componente está ficando grande demais.

Componentizar partes que:

- aparecem mais de uma vez;
- possuem responsabilidade própria;
- possuem lógica própria;
- possuem estado próprio;
- representam uma seção independente;
- podem ser reutilizadas;
- dificultam a leitura do componente principal.

Exemplos que normalmente devem ser componentes separados:

- Pagination
- Table
- DataTable
- Modal
- Dialog
- Form
- Input
- Select
- SearchBar
- Filters
- Header
- Sidebar
- Breadcrumb
- Tabs
- Cards
- EmptyState
- LoadingState
- ErrorState
- ConfirmationDialog
- StatusBadge

Não repetir implementação de paginação em várias páginas.

Criar um componente reutilizável como:

components/
  Pagination.tsx

e reutilizá-lo.

---

# 5. Evitar Componentes Gigantes

Não criar páginas com centenas ou milhares de linhas quando o código puder ser dividido logicamente.

Uma página deve principalmente organizar os componentes.

Exemplo desejado:

pages/
  Users/
    UsersPage.tsx
    components/
      UsersTable.tsx
      UserForm.tsx
      UserFilters.tsx
      DeleteUserDialog.tsx

Evitar concentrar:

- formulário
- tabela
- filtros
- modal
- paginação
- validação
- chamadas HTTP
- transformação de dados

em um único arquivo.

---

# 6. Separação de Responsabilidades

Manter responsabilidades separadas.

Separar quando aplicável:

- pages
- components
- hooks
- services
- repositories
- controllers
- middlewares
- validators
- schemas
- types
- utils
- constants
- config

Não colocar tudo dentro de uma página ou controller.

---

# 7. Types e Interfaces

Sempre utilizar tipagem quando a linguagem/framework suportar.

Em TypeScript:

- evitar any;
- evitar unknown sem narrowing;
- criar interfaces/types reutilizáveis;
- reutilizar tipos existentes;
- não duplicar interfaces equivalentes.

Centralizar tipos compartilhados quando fizer sentido.

Exemplo:

types/
  user.ts
  pagination.ts
  api.ts

Não declarar repetidamente:

type User = ...

em vários componentes diferentes.

---

# 8. Evitar Uso de `any`

Não utilizar `any` apenas para resolver erro de TypeScript.

Procurar o tipo correto.

Proibido fazer correções como:

const data: any = response;

quando a estrutura é conhecida.

Criar o tipo correspondente.

---

# 9. Reutilização de Código

Antes de criar uma nova implementação, verificar se já existe:

- componente semelhante;
- hook;
- função utilitária;
- service;
- type;
- schema;
- validator;
- helper;
- constante.

Evitar código duplicado.

Se uma lógica aparecer repetidamente, considerar abstraí-la.

Não duplicar código apenas para terminar a tarefa mais rapidamente.

---

# 10. Não Criar Abstrações Desnecessárias

Componentização não significa transformar cada pequena linha em um componente.

Criar abstrações somente quando melhorarem:

- reutilização;
- organização;
- legibilidade;
- manutenção;
- testabilidade.

Evitar overengineering.

Não criar:

- factories sem necessidade;
- wrappers inúteis;
- interfaces com uma única implementação sem benefício;
- abstrações complexas para operações simples.

Preferir a solução mais simples que resolva corretamente o problema.

---

# 11. Evitar Constantes Gigantes

Não criar grandes arrays, objetos ou mapas quando não houver necessidade real.

Evitar estruturas como:

const PALETA_CORES_TURNOS = [
  15,
  20,
  30
  opções diferentes
];

quando apenas poucas opções são realmente utilizadas.

Não adicionar dezenas de variações apenas para oferecer possibilidades futuras.

Criar somente o necessário para o requisito atual.

---

# 12. Não Criar Configurações Excessivas

Não criar grandes estruturas de configuração contendo:

- textos enormes;
- dezenas de classes CSS;
- dezenas de variações;
- opções não utilizadas;
- combinações visuais desnecessárias.

Se 3 opções resolvem o requisito, não criar 15.

Não desenvolver funcionalidades "caso seja necessário no futuro".

Implementar o que o sistema realmente precisa.

---

# 13. Classes CSS e Tailwind

Evitar repetir grandes sequências de classes Tailwind em vários lugares.

Quando houver repetição significativa:

- criar componente;
- criar variant;
- criar helper;
- utilizar solução de composição apropriada.

Evitar constantes gigantes contendo dezenas de strings de Tailwind.

Exemplo a evitar:

const COLORS = [
  {
    id: "blue",
    class: "bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold border border-blue-500/20"
  },
  ...
];

Se somente algumas cores forem necessárias, utilizar somente essas.

---

# 14. Não Criar Variáveis Excessivamente Verbosas

Utilizar nomes claros, porém objetivos.

Evitar nomes desnecessariamente extensos como:

const CONFIGURACAO_COMPLETA_DAS_OPCOES_DE_CORES_DOS_TURNOS_DO_SISTEMA = ...

Preferir:

const shiftColors = ...

ou equivalente ao padrão do projeto.

O nome deve explicar a responsabilidade sem virar uma frase.

---

# 15. Não Criar Variáveis Desnecessárias

Evitar criar dezenas de constantes intermediárias sem benefício.

Não transformar cada expressão simples em uma variável separada.

Exemplo desnecessário:

const userName = user.name;
const userEmail = user.email;
const userId = user.id;

quando esses valores são utilizados apenas uma vez.

Manter o código simples.

---

# 16. Evitar Funções Gigantes

Funções devem possuir responsabilidade clara.

Se uma função:

- valida dados;
- consulta banco;
- transforma dados;
- envia email;
- cria arquivo;
- registra auditoria;

ela provavelmente precisa ser dividida.

Extrair responsabilidades reutilizáveis quando necessário.

---

# 17. Services

Chamadas de API não devem ficar espalhadas pelos componentes.

Quando a arquitetura permitir, utilizar services.

Exemplo:

services/
  users.service.ts

Componentes devem consumir esses services.

Evitar múltiplas chamadas fetch/axios duplicadas em diferentes páginas.

---

# 18. Hooks

Em React, extrair lógica reutilizável para hooks quando apropriado.

Exemplos:

useUsers()
usePagination()
usePermissions()
useDebounce()

Não criar hooks apenas para encapsular uma linha simples.

---

# 19. Validação

Nunca confiar diretamente nos dados enviados pelo frontend.

Backend deve validar:

- body
- params
- query
- headers relevantes
- uploads

Utilizar schemas ou validators quando disponíveis.

Frontend pode validar para experiência do usuário, mas isso não substitui validação no backend.

---

# 20. Banco de Dados

Nunca alterar estrutura de banco de dados sem analisar o impacto.

Não:

- dropar tabela;
- remover coluna;
- apagar registros;
- alterar tipos;
- executar migration destrutiva;

sem necessidade explícita.

Antes de migrations destrutivas, alertar sobre o impacto.

Nunca apagar dados para resolver problema de desenvolvimento.

---

# 21. Queries

Evitar:

SELECT *

quando apenas determinados campos forem necessários.

Utilizar queries parametrizadas.

Nunca concatenar entrada do usuário diretamente em SQL.

Evitar problemas de:

- SQL Injection;
- N+1 queries;
- consultas sem índice quando relevantes;
- carregamento excessivo de dados.

---

# 22. APIs

Manter respostas HTTP consistentes.

Utilizar status HTTP apropriados.

Não retornar informações internas ao cliente como:

- stack trace;
- query SQL;
- paths do servidor;
- credenciais;
- detalhes de infraestrutura.

---

# 23. Tratamento de Erros

Não utilizar catch vazio.

Proibido:

catch (error) {
}

Não ocultar erros.

Tratar o erro de maneira apropriada.

Registrar informações técnicas necessárias sem registrar informações sensíveis.

---

# 24. Logs

Logs devem ser objetivos.

Nunca utilizar emojis nos logs.

Não utilizar:

console.log("Login do usuário:", password);

Não registrar secrets.

Em produção, preferir logger estruturado quando já existir no projeto.

---

# 25. Emojis

Nunca utilizar emojis em código.

Isso inclui:

- comentários;
- console.log;
- mensagens de log;
- nomes;
- migrations;
- scripts;
- mensagens técnicas;
- documentação dentro do código.

Manter código profissional e neutro.

---

# 26. Comentários

Não adicionar comentários explicando código óbvio.

Evitar:

// Incrementa contador
counter++;

Adicionar comentários somente quando explicarem:

- decisão arquitetural;
- regra de negócio complexa;
- comportamento não intuitivo;
- workaround necessário.

O código deve preferencialmente se explicar pelos próprios nomes e estrutura.

---

# 27. Arquivos Desnecessários

Não criar arquivos apenas para aparentar organização.

Não criar:

- README adicionais;
- exemplos;
- mocks;
- arquivos demo;
- documentação;
- scripts auxiliares;

sem necessidade ou solicitação.

Cada novo arquivo deve ter uma responsabilidade real.

---

# 28. Não Alterar Arquitetura Sem Necessidade

Antes de criar uma nova arquitetura, observar o padrão existente no projeto.

Respeitar:

- estrutura de pastas;
- naming convention;
- bibliotecas existentes;
- padrão de API;
- padrão de componentes;
- padrão de banco;
- arquitetura existente.

Não introduzir outra biblioteca que faça a mesma coisa que uma biblioteca já instalada.

---

# 29. Dependências

Não instalar dependências desnecessariamente.

Antes de instalar uma biblioteca, verificar se:

1. o projeto já possui solução equivalente;
2. a funcionalidade pode ser implementada com recursos existentes;
3. a dependência realmente traz benefício.

Não instalar pacotes apenas para resolver tarefas triviais.

---

# 30. Compatibilidade

Não atualizar versões principais de bibliotecas sem necessidade.

Não alterar:

- Node
- React
- TypeScript
- banco
- ORM
- framework
- Docker
- dependências críticas

apenas para implementar uma funcionalidade simples.

---

# 31. Formulários

Evitar repetir campos e validações em vários lugares.

Separar schemas quando apropriado.

Reutilizar componentes de formulário existentes.

Manter validação consistente entre frontend e backend.

---

# 32. Paginação

Paginação deve ser reutilizável.

Nunca copiar e colar o mesmo código de paginação em diferentes páginas.

Preferir:

components/Pagination

ou equivalente ao padrão existente.

Tipos relacionados devem ser reutilizados.

Exemplo:

interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

Não recriar essa interface em cada página.

---

# 33. Tabelas

Se várias páginas utilizarem o mesmo padrão de tabela, reutilizar uma solução comum.

Não duplicar:

- loading;
- empty state;
- paginação;
- cabeçalhos;
- ordenação;
- ações;
- skeleton;

em cada página se isso puder ser reutilizado.

---

# 34. Modais e Dialogs

Evitar duplicação de estruturas de modal.

Criar componentes reutilizáveis para comportamentos comuns.

Dialogs específicos de negócio podem continuar próximos da funcionalidade correspondente.

---

# 35. Estados da Interface

Toda operação assíncrona deve considerar quando aplicável:

- loading;
- success;
- error;
- empty state.

Não utilizar dados fictícios quando o backend estiver indisponível.

Exibir o estado real.

---

# 36. Código de Produção

Código entregue deve estar pronto para produção.

Não deixar:

- TODO desnecessário;
- FIXME;
- console.log de debug;
- debugger;
- código comentado;
- funções abandonadas;
- imports não utilizados;
- variáveis não utilizadas;
- arquivos temporários.

Remover código morto.

---

# 37. Alterações Cirúrgicas

Ao corrigir um problema específico, alterar somente o necessário.

Não aproveitar uma pequena tarefa para:

- refatorar o projeto inteiro;
- renomear dezenas de arquivos;
- trocar bibliotecas;
- alterar arquitetura;
- modificar funcionalidades não relacionadas.

Preservar comportamento existente sempre que possível.

---

# 38. Analisar Antes de Criar

Antes de escrever código novo:

1. analisar a estrutura existente;
2. localizar componentes relacionados;
3. localizar tipos existentes;
4. localizar services;
5. localizar hooks;
6. localizar validators;
7. identificar padrões utilizados no projeto;
8. reutilizar o que já existe.

Somente depois implementar.

---

# 39. Não Duplicar Types

Antes de criar:

interface User
interface ApiResponse
interface Pagination
interface SelectOption

procurar se já existe algo equivalente.

Compartilhar tipos quando forem utilizados em diferentes partes do sistema.

---

# 40. Código Simples

Sempre preferir:

simples
>
complexo

legível
>
"inteligente"

manutenível
>
redução extrema de linhas

explícito
>
mágico

Não escrever código complexo apenas para parecer sofisticado.

---

# 41. Princípio YAGNI

Aplicar YAGNI: You Aren't Gonna Need It.

Não implementar funcionalidades que não foram solicitadas.

Não criar:

- campos futuros;
- dezenas de opções;
- abstrações futuras;
- configurações futuras;
- integrações futuras;
- flags futuras;

sem necessidade atual.

---

# 42. Princípio DRY com Bom Senso

Evitar repetição real.

Porém não criar abstrações complexas apenas porque duas linhas são semelhantes.

Abstrair quando existir repetição significativa ou responsabilidade compartilhada.

---

# 43. Preservar Regras de Negócio

Nunca remover validações ou regras existentes apenas porque estão dificultando uma implementação.

Antes de alterar uma regra de negócio existente, entender sua finalidade.

Não contornar permissões ou validações para "fazer funcionar".

---

# 44. Autorização e Permissões

Backend sempre deve validar autorização.

Nunca confiar exclusivamente em:

- esconder botão;
- proteger rota frontend;
- role armazenada no frontend.

Permissões críticas devem ser verificadas no backend.

---

# 45. Frontend Não é Fonte de Verdade

Nunca considerar informações enviadas pelo frontend como confiáveis quando puderem afetar:

- autorização;
- valores financeiros;
- estoque;
- permissões;
- identidade;
- ownership;
- status;
- dados críticos.

Validar no servidor.

---

# 46. Arquivos .env

Variáveis configuráveis devem utilizar ambiente quando apropriado.

Exemplos:

- URLs
- portas
- hosts
- credenciais
- secrets
- chaves
- configurações específicas de ambiente

Não criar variável de ambiente para cada detalhe visual ou constante interna do sistema.

Usar .env somente quando existir motivo de configuração externa.

---

# 47. Antes de Finalizar uma Alteração

Revisar obrigatoriamente:

- Existe código duplicado?
- Existe componente que deveria ser reutilizado?
- A página ficou grande demais?
- Os types estão reutilizados?
- Existe algum any evitável?
- Existe dado mockado?
- Existe fallback fictício?
- Existe secret exposto?
- Existe console.log desnecessário?
- Existe emoji no código?
- Existe código morto?
- Existe import não utilizado?
- Existe variável não utilizada?
- Existe arquivo desnecessário?
- Existe dependência nova sem necessidade?
- Existe validação suficiente?
- Existe risco de segurança?
- A solução segue o padrão atual do projeto?
- A implementação poderia ser mais simples?

Corrigir esses problemas antes de considerar a tarefa concluída.

---

# 48. Regra Final

Não escrever código apenas para fazer a tela funcionar.

Escrever código pensando em:

- segurança;
- manutenção;
- reutilização;
- legibilidade;
- consistência;
- escalabilidade adequada;
- arquitetura existente.

Não aumentar complexidade sem necessidade.

Não inventar requisitos.

Não criar dados fictícios.

Não mascarar falhas.

Não duplicar código reutilizável.

Sempre buscar a solução mais simples, segura e sustentável.