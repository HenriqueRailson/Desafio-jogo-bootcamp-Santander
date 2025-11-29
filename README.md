Sistema de Criação de Heróis em JavaScript

Este projeto demonstra a criação e o uso de uma classe genérica de herói em JavaScript, utilizando a biblioteca prompt-sync para interação com o usuário via terminal (Node.js).

O sistema permite que o usuário defina o nome, idade e tipo do herói, e em seguida, exibe uma mensagem de ataque específica baseada no tipo escolhido.

🚀 Funcionalidades

Criação de Objeto: Instancia um objeto Heroi com propriedades nome, idade e tipo.

Ataque Dinâmico: O método atacar() calcula o tipo de ataque (magia, espada, etc.) baseado na propriedade tipo.

Flexibilidade: Aceita classes que não estão listadas, atribuindo a elas um "Ataque genérico".

Tratamento de Input: Converte o input do usuário para minúsculas (.toLowerCase()) para garantir que "MAGO" seja tratado corretamente como "mago".

⚙️ Requisitos do Sistema
Para rodar este código, você precisa ter o Node.js instalado.

Instalação da Dependência
Este código utiliza o prompt-sync para ler a entrada do usuário no terminal. Instale-o executando o seguinte comando na pasta do projeto:

npm install prompt-sync

💻 Como Rodar o Projeto
Salve o código principal em um arquivo chamado, por exemplo, heroi.js.

Execute o arquivo via Node.js
node heroi.js
