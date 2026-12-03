# ClimaFrio Refrigeração e Climatização — Site Institucional

Site institucional responsivo da **ClimaFrio Refrigeração e Climatização** (São Gonçalo — RJ), com foco em instalação, limpeza, higienização, manutenção de ar-condicionado e serviços de refrigeração.

## Estrutura do Projeto (GitHub & Vercel)

```text
├── public/
│   ├── favicon.svg              # Emblema ClimaFrio
│   ├── robots.txt               # Indexação de buscadores
│   └── images/                  # Imagens locais servidas em /images/*.jpg
│       ├── hero-climatizacao.jpg
│       ├── instalacao-ar.jpg
│       ├── limpeza-ar.jpg
│       ├── manutencao-ar.jpg
│       ├── refrigeracao-geral.jpg
│       └── sobre-climafrio.jpg
├── src/
│   ├── components/              # Componentes React por seção
│   ├── data/
│   │   ├── site-content.json    # Copy, serviços, diferenciais, FAQ, endereço e contatos
│   │   └── siteData.ts          # Utilitários de WhatsApp e máscara de telefone
│   ├── App.tsx                  # Composição das seções
│   ├── index.css                # Paleta glacial ClimaFrio e tokens Tailwind CSS v4
│   └── main.tsx                 # Ponto de entrada
├── index.html                   # Meta tags SEO e fontes
├── package.json                 # Dependências compatíveis com npm/Vercel
├── tsconfig.json                # Configuração TypeScript
├── vercel.json                  # Configuração de deploy Vite SPA na Vercel
└── vite.config.ts               # Configuração Vite
```

## Comandos Locais

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Atendimento e Contatos Configurados

- **WhatsApp:** `(21) 99918-7855` (`https://wa.me/5521999187855`)
- **Instagram:** `@climafrioref`
- **Endereço:** Av. Alzira Vargas, 2008 · Pacheco — São Gonçalo/RJ · CEP: 24736-190
