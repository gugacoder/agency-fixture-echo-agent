# Echo Agent (fixture de teste)

Este repositório é um **fixture de teste** criado para provar o PRP-011
(start/stop/logs) da frente `agents-auth` do Atrium — não é um agente de
produção.

## O que ele faz

Sobe um servidor HTTP mínimo (Node puro, sem dependências) que:

- Escuta na porta indicada por `PORT` (o supervisor do `agency` define essa
  variável no spawn).
- Responde `200 ok` a qualquer requisição — serve como alvo de health-check.
- Emite uma linha de log a cada 2 segundos (`heartbeat`) e uma linha por
  requisição recebida — usado para provar o stream contínuo de logs.

## Como ele sobe

`.system/start.sh` — convenção de descoberta espelhando a mesma ordem já
usada pelo instalador (`.system/install.sh` → `.systems/install.sh` →
`install.sh`), agora para o comando de start:
`.system/start.sh` → `.systems/start.sh` → `start.sh`.
