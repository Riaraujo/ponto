# Sistema de Ponto Eletrônico - Versão 2.0

Um sistema web elegante e funcional para controle de jornada de trabalho, desenvolvido com HTML, CSS e JavaScript puro. **Agora sem necessidade de login inicial!**

## 🚀 Características

### ✨ Design Moderno
- Interface limpa e profissional
- Paleta de cores corporativas (azul escuro, branco e cinza)
- Design responsivo para desktop e mobile
- Animações e efeitos visuais suaves
- Ícones intuitivos (Font Awesome)

### 🔄 **NOVO: Sistema Sem Login Inicial**
- **Acesso direto ao sistema** - sem tela de login
- **Seleção de usuário na própria página** de registro de ponto
- **Validação de credenciais no momento do uso**
- **Troca rápida de usuários** sem necessidade de logout/login
- **Maior flexibilidade** para ambientes compartilhados

### 📊 Dashboard Principal
- **Seleção de Usuário Integrada:**
  - Dropdown com lista de usuários disponíveis
  - Campo de senha com opção de mostrar/esconder
  - Validação em tempo real das credenciais
  - Botão para trocar usuário rapidamente

- **Cabeçalho Inteligente:**
  - Nome da empresa e logo
  - Data e horário em tempo real
  - Título do sistema

- **Registro de Ponto:**
  - Botões grandes e intuitivos para cada tipo de registro
  - Modal de confirmação com horário exato e usuário
  - Validação contra registros duplicados
  - Feedback visual de sucesso

- **Calendário Interativo:**
  - Visualização do mês atual
  - Navegação entre meses
  - Destaque para dias com registros do usuário ativo
  - Indicação visual do dia atual

- **Registros do Dia:**
  - Visualização em tempo real dos horários registrados
  - Cálculo automático de horas trabalhadas
  - Filtrado por usuário selecionado
  - Botão para salvar registros

### 📈 Página de Histórico
- **Seleção de Usuário:**
  - Interface idêntica ao dashboard para consistência
  - Validação de credenciais antes de exibir dados
  - Troca rápida entre usuários

- **Filtros Avançados:**
  - Por mês e ano
  - Por período específico
  - Busca por data
  - Limpeza rápida de filtros

- **Resumo Estatístico:**
  - Dias trabalhados no período
  - Total de horas trabalhadas
  - Média diária de horas
  - Contagem de dias irregulares

- **Tabela Completa:**
  - Ordenação por qualquer coluna
  - Paginação inteligente
  - Status visual dos registros
  - Ações para cada registro (visualizar/editar)

- **Exportação de Dados:**
  - Exportar para Excel (CSV)
  - Imprimir relatórios
  - Relatórios formatados por usuário

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização avançada com:
  - Flexbox e Grid Layout
  - Animações e transições
  - Media queries para responsividade
  - Variáveis CSS customizadas
- **JavaScript ES6+** - Funcionalidades interativas:
  - Manipulação do DOM
  - LocalStorage para persistência por usuário
  - Validações em tempo real
  - Gerenciamento de estado por usuário

## 📁 Estrutura do Projeto

```
ponto_eletronico/
├── index.html              # Página de redirecionamento
├── css/
│   ├── login.css           # Estilos (mantido para compatibilidade)
│   ├── dashboard.css       # Estilos do dashboard (atualizado)
│   └── history.css         # Estilos da página de histórico (atualizado)
├── html/
│   ├── dashboard.html      # Dashboard principal (modificado)
│   └── history.html        # Página de histórico (modificada)
├── js/
│   ├── login.js           # Lógica (mantido para compatibilidade)
│   ├── dashboard.js       # Funcionalidades do dashboard (reescrito)
│   └── history.js         # Funcionalidades do histórico (reescrito)
└── README.md              # Este arquivo
```

## 🚀 Como Usar

### 1. Acesso ao Sistema
1. Abra o arquivo `index.html` em um navegador web
2. O sistema redirecionará automaticamente para o dashboard
3. **Não há mais tela de login inicial!**

### 2. Selecionando Usuário
1. No dashboard, selecione um usuário no dropdown
2. Digite a senha correspondente
3. Clique em "Validar" para ativar o usuário
4. Use "Trocar Usuário" para mudar rapidamente

### 3. Registrando Ponto
1. Com um usuário validado, clique no botão correspondente ao tipo de registro
2. Confirme o horário no modal (que mostra o usuário ativo)
3. O registro será salvo automaticamente para o usuário
4. Use o botão "Gravar Registros" para finalizar o dia

### 4. Visualizando Histórico
1. Clique em "Ver Histórico" no dashboard
2. Selecione e valide um usuário (pode ser diferente do dashboard)
3. Use os filtros para encontrar registros específicos
4. Clique no ícone de olho para ver detalhes de um registro
5. Use os botões de exportação para gerar relatórios

## 🔧 Funcionalidades Técnicas

### Validações Implementadas
- ✅ Prevenção de registros duplicados no mesmo dia por usuário
- ✅ Validação de campos obrigatórios na seleção de usuário
- ✅ Verificação de credenciais em tempo real
- ✅ Validação de formato de dados

### Persistência de Dados
- 📦 Utiliza LocalStorage do navegador
- 🔄 Dados organizados por usuário e data
- 💾 Backup automático dos registros por usuário
- 🗂️ Estrutura: `punch_{username}_{date}`

### Responsividade
- 📱 Layout adaptativo para mobile
- 🖥️ Otimizado para desktop
- 📐 Breakpoints inteligentes
- 👆 Suporte a touch em dispositivos móveis

## 🎨 Paleta de Cores

- **Azul Principal:** `#1e3c72` e `#2a5298`
- **Verde (Sucesso):** `#10b981`
- **Laranja (Alerta):** `#f59e0b`
- **Vermelho (Erro):** `#ef4444`
- **Cinza (Neutro):** `#64748b` e `#f8fafc`

## 📋 Credenciais de Teste

| Usuário | Senha | Nome | Perfil |
|---------|-------|------|--------|
| admin | 123456 | Administrador | Administrador |
| funcionario1 | senha123 | João Silva | Funcionário |
| funcionario2 | senha456 | Maria Santos | Funcionário |
| 001 | 123 | Pedro Oliveira | Funcionário |
| 002 | 456 | Ana Costa | Funcionário |

## 🆕 Novidades da Versão 2.0

### ✅ Melhorias Implementadas
- **Eliminação da tela de login inicial** - acesso direto ao sistema
- **Seleção de usuário integrada** nas páginas principais
- **Validação de credenciais sob demanda** - apenas quando necessário
- **Troca rápida de usuários** sem perder contexto
- **Interface mais intuitiva** para ambientes compartilhados
- **Persistência de dados por usuário** mais robusta
- **Navegação simplificada** entre funcionalidades

### 🔄 Fluxo de Uso Simplificado
1. **Abrir sistema** → Acesso direto ao dashboard
2. **Selecionar usuário** → Dropdown + senha + validar
3. **Registrar ponto** → Botões disponíveis imediatamente
4. **Trocar usuário** → Um clique para mudar
5. **Ver histórico** → Seleção independente de usuário

### 🎯 Benefícios
- **Menos cliques** para acessar funcionalidades
- **Maior flexibilidade** em ambientes compartilhados
- **Interface mais limpa** e intuitiva
- **Melhor experiência do usuário** geral
- **Manutenção simplificada** do código

## 🔮 Funcionalidades Futuras

- [ ] Integração com banco de dados
- [ ] Relatórios em PDF
- [ ] Notificações push
- [ ] Geolocalização para registros
- [ ] API REST para integração
- [ ] Dashboard administrativo
- [ ] Controle de férias e faltas
- [ ] Autenticação biométrica
- [ ] Sincronização em nuvem

## 📞 Suporte

Para dúvidas ou sugestões sobre o sistema, entre em contato com a equipe de desenvolvimento.

---

**Desenvolvido com ❤️ para facilitar o controle de jornada de trabalho**

*Versão 2.0 - Sistema sem login inicial para maior praticidade*

