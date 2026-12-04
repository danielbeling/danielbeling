# Manual Genérico de Migração de Sistemas para a Arquitetura CI/CD da PMJ

**Finalidade:** roteiro reutilizável para migrar aplicações legadas ou externas à arquitetura institucional para GitHub, Jenkins, GHCR e staging da Prefeitura Municipal de Jaru.  
**Referências práticas:** `pmj-pgm`, `pmj-escala` e implementações vigentes em `pmj-infra`, `pmj-jenkins-library` e `pmj-deploy`.  
**Escopo padrão:** onboarding e primeiro deploy em **staging**. Produção é uma etapa posterior e separada.  
**Princípio central:** alterar somente o que for comprovadamente necessário para build, empacotamento, integração, segurança e deploy.

---

Nome do sistema:
Identificador curto:
Local atual do código:
Repositório GitHub existente (se houver):
Stack conhecida (se houver):
Banco conhecido (se houver):
Domínio desejado para staging:

Use a seguinte solicitação:

## 1. Leia integralmente o manual anexado e audite o projeto informado.

Primeiro, faça somente a reauditoria técnica e produza um plano mínimo baseado nos arquivos reais. Não altere nada antes de identificar stack, scripts, banco, migrations, Dockerfiles, variáveis, health checks e o contrato atual da infraestrutura da PMJ.

Depois apresente:
1. diagnóstico comprovado;
2. arquivos estritamente necessários;
3. mudanças propostas;
4. validações locais;
5. riscos e bloqueios;
6. parecer OK TO GO ou BLOQUEADO.

Não faça deploy: o deploy é feito exclusivamente via pipeline do Jenkins manualmente pelo administrador, push, merge, configuração de VM ou alteração de banco até autorização explícita para cada etapa.
```

Trate este manual como roteiro, não como substituto da inspeção dos repositórios. Em caso de divergência, prevalecem as fontes executáveis atuais.

---

## 2. Campos do sistema a migrar

Preencha antes de iniciar:

| Campo | Valor |
| --- | --- |
| Nome completo | `<NOME_DO_SISTEMA>` |
| Identificador curto | `<ID>` |
| Repositório esperado | `pmj-<ID>` |
| Domínio de staging | `staging-<ID>.jaru.ro.gov.br` |
| Caminho na VM | `/srv/apps/<ID>/staging` |
| Projeto Compose | `pmj-<ID>-staging` |
| Imagem frontend | `ghcr.io/prefeitura-municipal-de-jaru/pmj-<ID>-frontend` |
| Imagem backend | `ghcr.io/prefeitura-municipal-de-jaru/pmj-<ID>-backend` |
| Banco de staging | `<ID>_staging` |
| Usuário do banco | `<ID>_staging` |
| Tipo de banco | `<MYSQL / POSTGRESQL / OUTRO / NENHUM>` |
| ORM ou driver | `<PRISMA / TYPEORM / MYSQL2 / PG / OUTRO>` |
| Responsável | `<NOME>` |
| Data | `<AAAA-MM-DD>` |

Não avance usando valores presumidos. Cada campo deve ser confirmado no código, na infraestrutura ou pelo administrador.

---

## 3. Arquitetura institucional

### 3.1 Separação de responsabilidades

#### `pmj-<sistema>`

Contém:

- código da aplicação;
- frontend e backend;
- testes e lockfiles;
- schema e migrations, quando existirem;
- Dockerfiles;
- exemplos de variáveis sem segredos;
- documentação funcional.

Não deve conter:

- credenciais reais;
- inventário de servidores;
- chaves SSH;
- Jenkinsfile específico quando o pipeline é centralizado;
- Compose operacional de staging, salvo exigência comprovada da arquitetura vigente.

#### `pmj-deploy`

Fonte declarativa do deploy:

```text
projects/<ID>/project.yml
projects/<ID>/compose/compose.yml
projects/<ID>/compose/compose.staging.yml
shared/infrastructure/inventory.yml
```

#### `pmj-infra`

Contém o `Jenkinsfile.integration`, parâmetros do job, seleção do projeto, localização dos manifestos e acionamento da Shared Library.

#### `pmj-jenkins-library`

Executa o fluxo genérico de checkout, testes, build, publicação, deploy, migrations e health check. Dados específicos de um sistema não devem ser codificados nela.

### 3.2 Fontes de verdade

Em caso de divergência, use esta ordem:

1. código e testes atuais da aplicação;
2. manifestos executáveis em `pmj-deploy`;
3. Compose e inventário vigentes;
4. implementação da `pmj-jenkins-library`;
5. `Jenkinsfile.integration` vigente;
6. manual oficial em `pmj-infra/docs`;
7. projetos de referência.

---

## 4. Restrições obrigatórias

Durante toda a migração:

1. Não alterar regras de negócio sem relação direta com o deploy.
2. Não alterar telas, estilos ou experiência do usuário.
3. Não remover funcionalidades.
4. Não fazer refatoração geral ou formatação massiva.
5. Não atualizar dependências sem necessidade comprovada.
6. Não trocar banco, ORM ou provider por conveniência.
7. Não editar migrations históricas.
8. Não executar migrations destrutivas em banco real.
9. Não versionar `.env`, senhas, tokens, chaves ou credenciais.
10. Não reutilizar database, usuário ou senha de outro sistema.
11. Não usar `latest` como artefato implantado.
12. Não criar produção durante uma migração autorizada somente para staging.
13. Não alterar outros projetos no `pmj-deploy` ou `pmj-infra`.
14. Não alterar a Shared Library apenas para cadastrar um projeto.
15. Não fazer push direto em `main` quando o repositório já participa do fluxo institucional.
16. Não executar merge automaticamente; o administrador humano revisa e integra.
17. Não executar deploy real até o DRY RUN e o checklist pré-deploy serem aprovados.
18. Não usar Docker privilegiado para contornar falta de `sudo`.
19. Não apagar volumes, bancos ou diretórios para corrigir falhas.
20. Não inventar nomes de host, rede, porta ou variáveis.

---

## 5. Fase 1 — Auditoria técnica completa

### 5.1 Estado do Git e arquivos

Antes de editar:

```bash
git status --short
git branch --show-current
git remote -v
git log --oneline -5
```

Preserve alterações preexistentes. Identifique arquivos ignorados, artefatos de build e arquivos grandes.

### 5.2 Estrutura e stack

Inspecione:

- `package.json`, lockfiles e workspaces;
- diretórios de frontend e backend;
- scripts reais de lint, tipos, testes, build e start;
- versão do Node e gerenciador de pacotes;
- Vite, React, Next, Nest, Express ou outras tecnologias;
- diretórios gerados (`dist`, `build`, `.next` etc.);
- entrypoints de produção;
- configuração de CORS;
- URLs da API;
- armazenamento de uploads;
- processos em background;
- integrações externas.

Buscas recomendadas:

```bash
rg -n "listen\(|PORT|HOST|CORS|ORIGIN|health|healthz" .
rg -n "DATABASE_URL|DB_HOST|DB_PORT|DB_NAME|DB_USER|DB_PASSWORD" .
rg -n "prisma|typeorm|sequelize|mysql2|mysql|postgres|pg" .
rg -n "migration|migrate|seed|setupDb|CREATE TABLE|ALTER TABLE" .
rg -n "upload|storage|filesystem|writeFile|multer" .
```

### 5.3 Banco e migrations

Responda com evidências:

1. O projeto usa banco?
2. Qual banco e versão compatível?
3. Qual ORM, driver ou biblioteca?
4. Onde está o schema?
5. Onde estão as migrations?
6. Qual comando seguro aplica migrations em staging?
7. Existe seed?
8. O seed é idempotente?
9. Há credenciais hardcoded?
10. O seed redefine usuários existentes?
11. O script encerra conexões e retorna código não zero na falha?
12. Quais artefatos precisam existir na imagem final?

Se o requisito disser que há banco, mas o código não apresentar driver, schema ou migrations, marque como **BLOQUEADO**. Não conclua que o banco é desnecessário sem reconciliar a divergência.

### 5.4 Health checks

Confirme:

- frontend: preferencialmente `/healthz`;
- backend: preferencialmente `/api/health`;
- códigos HTTP esperados;
- se o backend verifica o banco;
- utilitário disponível dentro da imagem (`wget`, `curl` ou `fetch` do Node);
- porta e host utilizados.

O backend em container deve escutar em `0.0.0.0`, não apenas em `localhost`.

### 5.5 Relatório de auditoria

Antes da implementação, entregue:

- arquitetura encontrada;
- banco e migrations;
- scripts reais;
- arquivos que já atendem ao padrão;
- arquivos a criar ou modificar;
- justificativa de cada alteração;
- bloqueios;
- parecer `OK TO GO` ou `BLOQUEADO`.

---

## 6. Fase 2 — Adaptação mínima da aplicação

### 6.1 Dockerfiles

Crie ou ajuste somente quando necessário.

Requisitos:

- build multi-stage;
- instalação determinística usando lockfile;
- contexto Docker compatível com a estrutura real;
- runtime sem dependências de desenvolvimento desnecessárias;
- execução sem root sempre que possível;
- entrypoint de produção;
- porta interna coerente;
- health check funcional;
- schema e migrations presentes quando necessários;
- logs em `stdout`/`stderr`.

Não use comando de desenvolvimento (`npm run dev`, hot reload) como processo do container.

### 6.2 Frontend SPA

Quando aplicável, o Nginx deve oferecer:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

Confirme `/healthz`. Evite duplicar o roteamento `/api` entre Traefik e Nginx sem necessidade.

### 6.3 Backend

Confirme:

- binding em `0.0.0.0`;
- porta obtida da variável real;
- endpoint `/api/health`;
- tratamento de indisponibilidade do banco;
- encerramento limpo;
- artefato compilado no caminho usado pelo Dockerfile.

### 6.4 Variáveis de ambiente

Crie `.env.staging.example` somente quando útil e sem segredos. Use exclusivamente variáveis consumidas pelo código.

Exemplo genérico MySQL:

```env
NODE_ENV=production
PORT=<PORTA_BACKEND>
DB_HOST=mysql
DB_PORT=3306
DB_NAME=<ID>_staging
DB_USER=<ID>_staging
DB_PASSWORD=
JWT_SECRET=
API_KEY=
UPLOAD_DIR=/app/uploads
ALLOWED_ORIGINS=https://staging-<ID>.jaru.ro.gov.br
```

No staging atual:

- `mysql` é o host DNS interno do MySQL;
- `pmj-mysql` é o nome da rede Docker;
- `https://mysql-staging.jaru.ro.gov.br/` é somente o phpMyAdmin.

Não confunda host, rede e interface administrativa.

### 6.5 Seeds administrativos

É proibido versionar usuário/senha padrão.

Se o sistema precisar criar o primeiro administrador:

- use variáveis opcionais `SEED_ADMIN_EMAIL` e `SEED_ADMIN_PASSWORD`;
- não redefina administradores existentes;
- não imprima senha nos logs;
- gere hash com algoritmo adequado;
- passe essas variáveis somente ao serviço de migration;
- remova-as do `.env` depois do primeiro deploy bem-sucedido.

### 6.6 Uploads

Se houver uploads, determine o caminho interno real e declare persistência. Exemplo:

```yaml
volumes:
  - /srv/apps/<ID>/staging/uploads:/app/uploads
```

Confirme UID/GID do usuário da imagem e prepare o host com as mesmas IDs numéricas.

---

## 7. Fase 3 — Manifestos no `pmj-deploy`

Crie:

```text
projects/<ID>/project.yml
projects/<ID>/compose/compose.yml
projects/<ID>/compose/compose.staging.yml
```

Copie o **schema**, não os valores específicos, de um projeto compatível.

### 7.1 `project.yml`

Deve declarar conforme o contrato real da Shared Library:

- ID e nome do projeto;
- repositório e branch;
- componentes e paths;
- comandos reais de teste e build;
- contextos e Dockerfiles;
- imagens GHCR;
- ambiente staging;
- servidor e caminho remoto;
- Compose;
- deploy automático;
- aprovação desabilitada apenas para staging;
- health check externo;
- restrição de produção.

Imagens:

```text
ghcr.io/prefeitura-municipal-de-jaru/pmj-<ID>-frontend:sha-<commit>
ghcr.io/prefeitura-municipal-de-jaru/pmj-<ID>-backend:sha-<commit>
```

Use os nomes reais das variáveis de imagem aceitas pela Shared Library. Não presuma `${TAG}` se a implementação usar URLs completas.

### 7.2 Compose base

Inclua somente serviços reais, por exemplo:

- `frontend`;
- `backend`;
- `migrate`, quando necessário.

Não inclua banco local quando o staging usa banco global compartilhado.

Para migration one-shot:

```yaml
backend:
  depends_on:
    migrate:
      condition: service_completed_successfully
```

Confirme que a versão do Compose e a Shared Library suportam a estratégia.

O serviço `migrate` deve:

- usar a imagem do backend;
- executar apenas o comando seguro;
- encerrar após concluir;
- retornar `0` em sucesso e valor diferente de zero em falha;
- não reiniciar continuamente;
- conectar-se somente às redes necessárias.

### 7.3 Overlay de staging

Padrão:

```text
Projeto Compose: pmj-<ID>-staging
Domínio: staging-<ID>.jaru.ro.gov.br
Caminho: /srv/apps/<ID>/staging
Proxy: pmj-proxy
MySQL: pmj-mysql
Host MySQL: mysql
```

Redes esperadas para aplicações MySQL:

| Serviço | Rede interna | `pmj-proxy` | `pmj-mysql` |
| --- | ---: | ---: | ---: |
| Frontend | Sim | Sim | Não |
| Backend | Sim | Sim | Sim |
| Migrate | Opcional | Não | Sim |

O Traefik deve encaminhar `/api` diretamente ao backend com prioridade maior que o frontend. Não exponha portas no host quando o acesso ocorre pelo proxy.

---

## 8. Fase 4 — Cadastro no `pmj-infra`

Inspecione o `Jenkinsfile.integration` atual.

Quando necessário:

1. adicione `<ID>` ao parâmetro `PROJECT_ID`;
2. mapeie para `projects/<ID>/project.yml`;
3. bloqueie `staging-then-production` enquanto produção não existir;
4. preserve os demais projetos;
5. preserve DRY RUN e aprovação de produção;
6. não replique lógica que pertence à Shared Library.

A mensagem de bloqueio deve ser clara:

```text
O projeto <ID> ainda não possui ambiente de produção configurado. Selecione staging.
```

---

## 9. Fase 5 — Validações locais

Execute apenas comandos reais do projeto.

### 9.1 Aplicação

Exemplos:

```bash
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
npm run validate
```

Não invente scripts ausentes.

### 9.2 Imagens

Use os contextos declarados no manifesto:

```bash
docker build -f <FRONTEND_DOCKERFILE> -t pmj-<ID>-frontend:local <FRONTEND_CONTEXT>
docker build -f <BACKEND_DOCKERFILE> -t pmj-<ID>-backend:local <BACKEND_CONTEXT>
```

Confirme:

- entrypoint;
- usuário efetivo;
- porta;
- health check;
- driver do banco;
- schema e migrations;
- script de migration.

### 9.3 Compose

```bash
docker compose \
  -f projects/<ID>/compose/compose.yml \
  -f projects/<ID>/compose/compose.staging.yml \
  config
```

Confirme no YAML renderizado:

- imagens e tags;
- serviços;
- variáveis;
- health checks;
- redes externas;
- ordem de migrations;
- volumes;
- labels Traefik;
- ausência de segredos;
- ausência de portas publicadas desnecessariamente.

### 9.4 Falha controlada da migration

Quando possível, teste contra host/porta inexistente, nunca contra banco real. Confirme código de saída diferente de zero e ausência de reconexão infinita.

Prefira `process.exitCode = 1` a `process.exit(1)` quando existir limpeza assíncrona em `finally`.

---

## 10. Fase 6 — GitHub e Pull Requests

### 10.1 Novo repositório da aplicação

Confirme que `Prefeitura-Municipal-de-Jaru/pmj-<ID>` não existe. Crie-o vazio na organização e com a visibilidade institucional correta. Nunca crie em conta pessoal.

Antes do primeiro push:

- revise `.gitignore`;
- remova `.env`, builds, uploads e dependências;
- procure segredos;
- valide o build;
- confira o diff.

Para um repositório novo, o commit inicial pode criar a `main`. Após isso, mudanças devem seguir PR.

### 10.2 Alterações centrais

Crie branches e PRs separadas:

```text
pmj-deploy: feat/add-<ID>-staging
pmj-infra:  feat/enable-<ID>-integration
```

Não misture repositórios ou assuntos. Não faça merge automaticamente.

Se algo tiver sido enviado diretamente à `main`, não reescreva o histórico. Faça correções posteriores por novas PRs; nunca use force push.

### 10.3 Conteúdo mínimo das PRs

- objetivo;
- arquivos criados/modificados;
- banco e redes;
- comandos executados;
- resultados de build/Compose;
- ausência de segredos;
- confirmação de que não houve deploy.

---

## 11. Fase 7 — Preparação da VM de staging

### 11.1 Contas

Padrão observado:

- `dev`: administração da VM, membro de `sudo` e Docker;
- `deploy`: usuário do Jenkins, sem `sudo`;
- UID/GID da aplicação: definido pela imagem, frequentemente `1000:1000`.

Não use Docker para contornar falta de `sudo`. Entre como `dev` para provisionamento.

### 11.2 Diagnóstico inicial

```bash
hostname
whoami
id
sudo -v
docker --version
docker compose version
docker network ls
docker ps
docker network inspect pmj-proxy
docker network inspect pmj-mysql
```

Não reinicie serviços globais.

### 11.3 Diretórios

Como `dev`:

```bash
sudo install -d -o deploy -g deploy -m 0750 /srv/apps/<ID>
sudo install -d -o deploy -g deploy -m 0750 /srv/apps/<ID>/staging
```

Se houver uploads e o container usar UID/GID 1000:

```bash
sudo install -d -o 1000 -g 1000 -m 0750 /srv/apps/<ID>/staging/uploads
```

Valide com `stat`. O nome exibido no host pode ser `dev:dev`; o que importa para bind mounts é a ID numérica.

---

## 12. Fase 8 — MySQL global compartilhado

### 12.1 Convenções

```text
Container global: pmj-staging-mysql
Rede externa: pmj-mysql
Host DNS interno: mysql
Porta interna: 3306
Interface administrativa: https://mysql-staging.jaru.ro.gov.br/
```

O phpMyAdmin é apenas uma interface. Aplicações não usam sua URL como host.

### 12.2 Verificar existência

Sem exibir a senha root:

```bash
docker exec pmj-staging-mysql sh -lc '
mysql -N -uroot -p"$MYSQL_ROOT_PASSWORD" -e "
SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA
WHERE SCHEMA_NAME = '\''<ID>_staging'\'';
SELECT CONCAT(User, '\''@'\'', Host) FROM mysql.user
WHERE User = '\''<ID>_staging'\'';
"
'
```

Se já existir, não apague nem redefina. Investigue propriedade e uso.

### 12.3 Criar database e usuário

Gere senha forte na sessão sem imprimi-la:

```bash
APP_DB_PASSWORD="$(openssl rand -hex 32)"
```

Crie somente o database e usuário exclusivos:

```bash
printf '%s\n' \
  "CREATE DATABASE \`<ID>_staging\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" \
  "CREATE USER '<ID>_staging'@'%' IDENTIFIED BY '${APP_DB_PASSWORD}';" \
  "GRANT ALL PRIVILEGES ON \`<ID>_staging\`.* TO '<ID>_staging'@'%';" \
  "FLUSH PRIVILEGES;" |
docker exec -i pmj-staging-mysql sh -lc \
  'exec mysql -uroot -p"$MYSQL_ROOT_PASSWORD"'
```

Nunca conceda privilégios sobre `*.*`.

### 12.4 Testar conexão

```bash
docker run --rm \
  --network pmj-mysql \
  -e MYSQL_PWD="$APP_DB_PASSWORD" \
  mysql:8.0 \
  mysql --protocol=TCP -hmysql -P3306 \
  -u<ID>_staging -D<ID>_staging -N \
  -e "SELECT DATABASE(), CURRENT_USER();"
```

Resultado esperado:

```text
<ID>_staging    <ID>_staging@%
```

---

## 13. Fase 9 — `.env` remoto

Crie com proprietário `deploy`, modo `0600` e valores reais. Não mostre segredos em relatórios.

```bash
sudo install -o deploy -g deploy -m 0600 /dev/null \
  /srv/apps/<ID>/staging/.env
sudo nano /srv/apps/<ID>/staging/.env
```

Exemplo MySQL:

```env
NODE_ENV=production
PORT=<PORTA>
DB_HOST=mysql
DB_PORT=3306
DB_NAME=<ID>_staging
DB_USER=<ID>_staging
DB_PASSWORD=<SEGREDO>
JWT_SECRET=<SEGREDO>
API_KEY=<SEGREDO>
UPLOAD_DIR=/app/uploads
ALLOWED_ORIGINS=https://staging-<ID>.jaru.ro.gov.br
SEED_ADMIN_EMAIL=<OPCIONAL>
SEED_ADMIN_PASSWORD=<OPCIONAL>
```

Valide permissões:

```bash
sudo stat -c '%A %U:%G %n' /srv/apps/<ID>/staging/.env
sudo -u deploy test -r /srv/apps/<ID>/staging/.env && echo ENV_OK
sudo -u deploy test -w /srv/apps/<ID>/staging && echo DIRETORIO_OK
```

Depois de gravar o `.env`, elimine variáveis secretas da sessão com `unset`.

---

## 14. Fase 10 — DNS e proxy

Confirme:

```bash
getent ahosts staging-<ID>.jaru.ro.gov.br
```

O domínio deve apontar para o staging. O Traefik deve estar conectado a `pmj-proxy`.

Não edite configuração estática do Traefik se o roteamento for fornecido por labels Compose. Confirme que nomes de routers/services são exclusivos.

---

## 15. Fase 11 — DRY RUN no Jenkins

Somente depois de as PRs necessárias estarem em `main`, execute:

```text
PROJECT_ID=<ID>
TARGET_ENVIRONMENT=staging
RUN_DRY_RUN=true
```

O DRY RUN valida contexto e configuração, mas não comprova:

- checkout real da aplicação;
- build e testes;
- acesso ao GHCR;
- SSH/SCP;
- configuração da VM;
- migrations;
- health check real.

Teste também o bloqueio de produção, se previsto:

```text
PROJECT_ID=<ID>
TARGET_ENVIRONMENT=staging-then-production
RUN_DRY_RUN=true
```

Resultado esperado: bloqueio explícito.

---

## 16. Fase 12 — Checklist pré-deploy real

Antes de usar `RUN_DRY_RUN=false`, confirme:

- [ ] repositório oficial criado e acessível ao GitHub App;
- [ ] aplicação em `main`;
- [ ] PR do `pmj-deploy` integrada;
- [ ] PR do `pmj-infra` integrada;
- [ ] DRY RUN com `SUCCESS`;
- [ ] produção bloqueada;
- [ ] diretório remoto existe;
- [ ] usuário `deploy` consegue gravar no diretório;
- [ ] `.env` é `0600 deploy:deploy`;
- [ ] banco e usuário exclusivos existem;
- [ ] privilégios limitados ao database do sistema;
- [ ] conexão MySQL validada pela rede `pmj-mysql`;
- [ ] host MySQL é `mysql`;
- [ ] uploads têm persistência e permissões;
- [ ] DNS resolve corretamente;
- [ ] nenhum segredo foi versionado;
- [ ] administrador autorizou o primeiro deploy real.

---

## 17. Fase 13 — Primeiro deploy real em staging

Somente com autorização explícita:

```text
PROJECT_ID=<ID>
TARGET_ENVIRONMENT=staging
RUN_DRY_RUN=false
```

Acompanhe no Jenkins:

1. checkout;
2. testes;
3. build;
4. publicação das imagens `sha-*`;
5. transferência do Compose;
6. pull das imagens;
7. migration;
8. inicialização;
9. health check externo.

Em falha, não improvise comandos destrutivos. Registre etapa, mensagem, SHA e logs. Corrija código/configuração por PR quando aplicável.

---

## 18. Fase 14 — Validação pós-deploy

Na VM:

```bash
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.Networks}}'
docker compose -p pmj-<ID>-staging ps
```

Verifique:

- frontend e backend saudáveis;
- serviço migrate concluído com código zero;
- tag `sha-*` correta;
- redes corretas;
- logs sem segredos;
- `/healthz`;
- `/api/health`;
- acesso pelo domínio;
- login inicial;
- leitura/escrita no banco;
- uploads persistentes.

Após criar o primeiro administrador, remova `SEED_ADMIN_EMAIL` e `SEED_ADMIN_PASSWORD` do `.env` e confirme que deployments posteriores não alteram usuários existentes.

---

## 19. Rollback e falhas

Não presuma rollback automático.

Se staging falhar:

1. identifique a etapa e o SHA;
2. verifique logs dos containers;
3. confira `.env`, redes e DNS;
4. confira código de saída da migration;
5. corrija por PR;
6. reexecute a pipeline;
7. nunca apague banco ou volume para “destravar”.

Reverter imagem não reverte schema. Migration destrutiva exige backup e procedimento específico.

---

## 20. Modelo de relatório final por sistema

```markdown
# Relatório de Migração — pmj-<ID>

## Diagnóstico
- Stack:
- Banco/ORM:
- Scripts:
- Health checks:
- Persistência:

## Alterações na aplicação
- Arquivos criados:
- Arquivos modificados:
- Justificativas:

## Integração central
- PR pmj-deploy:
- PR pmj-infra:
- Commits:

## Staging
- Caminho:
- Banco:
- Usuário:
- Redes:
- DNS:
- Permissões:

## Validações
- Build frontend:
- Build backend:
- Docker frontend:
- Docker backend:
- Compose config:
- DRY RUN:
- Deploy real:
- Health check:

## Segurança
- Segredos versionados: NÃO
- Privilégios globais no banco: NÃO
- Produção configurada: NÃO
- Alterações desnecessárias: NÃO

## Pendências
- ...

## Parecer
- OK TO GO / BLOQUEADO / STAGING HOMOLOGADO
```

---


## 21. Critério de conclusão

Uma migração para staging somente está concluída quando:

- código está no repositório institucional;
- mudanças centrais passaram por PR;
- build e imagens foram validados;
- banco e usuário estão isolados;
- segredos permanecem fora do Git;
- DRY RUN foi aprovado;
- deploy real foi autorizado e concluído;
- migrations terminaram com sucesso;
- health checks estão saudáveis;
- validação funcional foi realizada;
- relatório final foi entregue.

Produção não faz parte dessa conclusão e deve possuir planejamento, VM, inventário, credenciais, backup, aprovação e promoção do mesmo SHA em etapa própria.
