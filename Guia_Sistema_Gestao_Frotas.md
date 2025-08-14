# Guia Completo do Sistema de Gestão de Frotas

## 1. Acesso ao Sistema
- Abra o navegador e acesse o endereço do sistema (localhost ou domínio configurado).
- Faça login com seu e-mail e senha cadastrados.
- Caso não tenha cadastro, clique em "Registrar" e preencha o formulário.

## 2. Navegação Principal
- Após login, você será direcionado ao **Dashboard**.
- O menu ou as "Ações Rápidas" permitem acessar as principais áreas:
  - Veículos
  - Motoristas
  - Manutenções
  - Abastecimentos
  - Odômetro
  - Alocações
  - Documentos
  - Alertas

## 3. Cadastro de Entidades
### Veículos
- Acesse "Veículos" pelo menu ou ação rápida.
- Clique em "Novo Veículo".
- Preencha os campos obrigatórios (placa, marca, modelo, ano, etc.).
- Salve para registrar o veículo.

### Motoristas
- Acesse "Motoristas".
- Clique em "Novo Motorista".
- Preencha os dados (nome, documento, CNH, validade, etc.).
- Salve para registrar o motorista.

### Manutenções
- Acesse "Manutenções".
- Clique em "Nova Manutenção".
- Informe o veículo, tipo, status, custos, odômetro, etc.
- Salve para registrar a manutenção.

### Abastecimentos
- Acesse "Abastecimentos".
- Clique em "Novo Abastecimento".
- Informe veículo, motorista, data, posto, litros, valor, odômetro, etc.
- Salve para registrar o abastecimento.

### Odômetro
- Acesse "Odômetro".
- Clique em "Nova Leitura".
- Informe veículo, data, leitura, etc.
- Salve para registrar.

### Alocações
- Acesse "Alocações".
- Clique em "Nova Alocação".
- Informe veículo, motorista, datas, observações.
- Salve para registrar.

### Documentos
- Acesse "Documentos".
- Clique em "Novo Documento".
- Informe veículo, tipo, número, datas, arquivo (opcional).
- Salve para registrar.

### Alertas
- Acesse "Alertas".
- Clique em "Novo Alerta".
- Informe veículo, tipo, mensagem, severidade.
- Salve para registrar.

## 4. Visualização e Edição
- Todas as entidades possuem listagem, busca e filtros.
- Clique em um item para visualizar detalhes.
- Use o botão de editar para alterar informações.
- Use o botão de excluir para remover registros (atenção: ação irreversível).

## 5. Dashboard
- Exibe estatísticas gerais: total de veículos, motoristas ativos, manutenções, custo de combustível, alertas críticos, taxa de utilização, etc.
- Os dados são atualizados automaticamente conforme os cadastros.

## 6. Responsividade
- O sistema é responsivo: funciona em computadores, tablets e celulares.
- Use o menu ou "Ações Rápidas" para navegar facilmente em qualquer dispositivo.

## 7. Banco de Dados
- O sistema utiliza **SQLite** (arquivo: `prisma/dev.db`).
- Para acesso manual:
  - Instale o [DB Browser for SQLite](https://sqlitebrowser.org/).
  - Abra o arquivo `prisma/dev.db` para visualizar ou editar dados diretamente (recomendado apenas para usuários avançados).

## 8. Dúvidas Frequentes
- **Não consigo acessar:** Verifique usuário/senha ou registre-se.
- **Dashboard não atualiza:** Recarregue a página após novos cadastros.
- **Erro ao cadastrar:** Verifique se todos os campos obrigatórios estão preenchidos corretamente.
- **Preciso de suporte:** Entre em contato com o administrador do sistema.

---

Este guia cobre todos os passos essenciais para uso do sistema de gestão de frotas. Para dúvidas específicas, consulte o suporte ou a documentação técnica.
