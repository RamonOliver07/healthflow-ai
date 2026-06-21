# HealthFlow AI

O **HealthFlow AI** é uma aplicação web de prontuário eletrônico inteligente e modular, desenvolvida para clínicas, hospitais, UBS, consultórios odontológicos, clínicas privadas e unidades públicas de saúde.

O sistema foi pensado para organizar o fluxo completo de atendimento, desde a recepção do paciente até a finalização da consulta, incluindo triagem, atendimento clínico, exames, prescrições, documentos, módulos odontológicos, especialidades médicas e apoio com inteligência artificial.

---

## Visão Geral

O HealthFlow AI simula um sistema moderno de gestão em saúde, com interface profissional, responsiva e tecnológica. A aplicação conta com dashboards, cards informativos, menus laterais, tabelas, modais, dados simulados e áreas específicas para diferentes perfis de usuários.

A proposta do sistema é demonstrar como um prontuário eletrônico pode integrar diferentes setores de uma unidade de saúde em um único ambiente digital.

---

## Principais Funcionalidades

* Tela de login com seleção de perfil
* Dashboard principal com indicadores
* Módulo de recepção
* Cadastro e gerenciamento de pacientes
* Controle de fila de atendimento
* Triagem com sinais vitais
* Atendimento clínico
* Módulo odontológico
* Odontograma visual
* Módulos de especialidades médicas
* Solicitação e controle de exames
* Área de análise de exames em 3D
* Assistente de IA clínica
* Prescrições
* Documentos clínicos
* Módulo financeiro
* Administração do sistema
* Avisos relacionados à LGPD e segurança de dados

---

## Fluxo de Atendimento

O sistema demonstra o fluxo completo de atendimento em saúde:

1. O paciente chega à recepção.
2. A recepção cadastra ou localiza o paciente.
3. O paciente realiza o check-in.
4. A triagem registra sinais vitais e informações iniciais.
5. O paciente entra na fila de atendimento.
6. O profissional de saúde chama o paciente.
7. A consulta é realizada.
8. O profissional registra anamnese, exame físico, conduta e evolução.
9. Exames podem ser solicitados ou anexados.
10. A IA auxilia na organização e análise das informações.
11. Prescrições, laudos e documentos podem ser gerados.
12. O atendimento é finalizado.
13. O histórico fica salvo na linha do tempo clínica do paciente.

---

## Módulo Odontológico

O HealthFlow AI possui uma área específica para odontologia, incluindo:

* Odontograma visual interativo
* Registro de procedimentos por dente
* Cáries, restaurações, canais, extrações, implantes e próteses
* Plano de tratamento odontológico
* Histórico odontológico
* Evolução por dente
* Radiografias
* Fotos intraorais
* Especialidades odontológicas

Especialidades contempladas:

* Clínica geral
* Ortodontia
* Endodontia
* Periodontia
* Implantodontia
* Cirurgia bucomaxilofacial
* Odontopediatria
* Prótese dentária
* Radiologia odontológica
* Harmonização orofacial

---

## Análise de Exames em 3D

Um dos destaques do sistema é a área de análise de exames em 3D, com visual tecnológico e futurista.

Essa área possui:

* Viewer 3D simulado
* Painel escuro premium
* Modelo anatômico ilustrativo
* Ferramentas de zoom, rotação, corte, contraste, medição e marcação
* Timeline de exames anteriores
* Cards com achados importantes
* Área para anotações profissionais
* Área de laudo
* Comparação de exames
* Apoio do assistente de IA

---

## Assistente de IA Clínica

O sistema possui um assistente chamado **MedAI Assistant**, criado para apoiar o profissional de saúde durante o uso do prontuário.

A IA pode auxiliar em:

* Resumo do histórico do paciente
* Organização dos sintomas relatados
* Sugestão de perguntas para anamnese
* Apoio na análise de exames
* Comparação de exames anteriores
* Apoio na escrita da evolução clínica
* Geração de resumos clínicos
* Identificação de informações faltantes
* Alertas sobre alergias, doenças prévias e medicamentos registrados

> Importante: a inteligência artificial atua apenas como apoio à decisão clínica. A avaliação final deve sempre ser realizada por um profissional de saúde habilitado.

---

## Tecnologias Utilizadas

* React
* TypeScript
* Tailwind CSS
* Vite
* Lucide React
* Context API
* Dados simulados em TypeScript

---

## Estrutura do Projeto

```text
src/
├── components/
│   ├── admin/
│   ├── ai/
│   ├── appointments/
│   ├── auth/
│   ├── consultations/
│   ├── dashboard/
│   ├── dental/
│   ├── exams/
│   ├── finance/
│   ├── layout/
│   ├── patients/
│   ├── reception/
│   └── triage/
├── context/
├── data/
├── types/
├── App.tsx
├── main.tsx
└── index.css
```

---

## Como Executar o Projeto

Clone o repositório:

```bash
git clone https://github.com/RamonOliver07/healthflow-ai.git
```

Acesse a pasta do projeto:

```bash
cd healthflow-ai
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

Acesse no navegador:

```text
http://localhost:5173
```

---

## Scripts Disponíveis

```bash
npm run dev
```

Executa o projeto em ambiente de desenvolvimento.

```bash
npm run build
```

Gera a versão de produção.

```bash
npm run preview
```

Executa uma prévia local da versão de produção.

---

## Segurança e LGPD

O sistema apresenta conceitos relacionados à proteção de dados sensíveis em saúde, como:

* Controle de acesso por perfil
* Proteção de dados do paciente
* Consentimento do paciente
* Registro de auditoria
* Histórico de alterações
* Boas práticas relacionadas à LGPD

---

## Status do Projeto

Projeto em desenvolvimento.

Esta versão apresenta uma interface funcional com dados simulados, navegação entre módulos e telas principais para demonstração do fluxo de um prontuário eletrônico multiprofissional.

---

## Autor

Desenvolvido por **Ramon Oliveira**.

---

## Observação

Este projeto é uma simulação acadêmica/prototipal de um sistema de prontuário eletrônico. Ele não deve ser utilizado como sistema real de diagnóstico, prescrição ou tomada de decisão clínica sem validação técnica, jurídica, médica e regulatória adequada.
