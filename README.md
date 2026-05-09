# Sincronização de Relógios em Sistemas Distribuídos: Algoritmo de Berkeley

Este projeto implementa o **Algoritmo de Berkeley** para sincronização de relógios em sistemas distribuídos. Ele oferece duas interfaces: uma aplicação de linha de comando (CLI) em Python e uma interface web interativa, permitindo a simulação e visualização dos ajustes de tempo necessários para manter a consistência entre os relógios de um servidor e seus clientes.

## Funcionalidades

- **Implementação do Algoritmo de Berkeley**: O coração do projeto reside na aplicação do algoritmo de Berkeley, que visa sincronizar os relógios de múltiplos nós em um sistema distribuído.
- **Interface de Linha de Comando (CLI) em Python**: Uma versão em Python que permite a interação via terminal, onde o usuário pode inserir a hora do servidor e dos clientes para observar o processo de sincronização.
- **Interface Web Interativa (HTML/CSS/JavaScript)**: Uma aplicação web que proporciona uma experiência visual para adicionar clientes (manualmente ou com tempos aleatórios) e simular a sincronização, exibindo os ajustes calculados.
- **Cálculo de Ajustes de Tempo**: O sistema calcula a média dos tempos reportados pelos clientes e pelo servidor para determinar os ajustes individuais necessários, garantindo que todos os relógios convirjam para um tempo comum.

## Como Funciona o Algoritmo de Berkeley (Neste Projeto)

1.  **Servidor Inicia**: O servidor lê sua própria hora atual.
2.  **Coleta de Horas dos Clientes**: O servidor solicita a hora de todos os clientes conectados.
3.  **Cálculo das Diferenças**: Para cada cliente, o servidor calcula a diferença entre a hora do cliente e a sua própria hora.
4.  **Cálculo da Média**: O servidor calcula a média dessas diferenças, considerando sua própria diferença como zero.
5.  **Envio de Ajustes**: O servidor envia o ajuste de tempo calculado para cada cliente, instruindo-os a adiantar ou atrasar seus relógios. O servidor também aplica o ajuste a si mesmo.

## Estrutura do Projeto

O repositório está organizado da seguinte forma:

```
. 
├── source/
│   ├── algoritmo.py        # Implementação do algoritmo de Berkeley em Python (CLI)
│   └── ui/
│       ├── index.html      # Estrutura da interface web
│       ├── script.js       # Lógica JavaScript da interface web e implementação do algoritmo
│       └── style.css       # Estilos CSS para a interface web
└── README.md
```

## Como Usar

### Versão Python (CLI)

1.  Navegue até o diretório `source/`.
2.  Execute o script `algoritmo.py`:
    ```bash
    python3 algoritmo.py
    ```
3.  Siga as instruções no terminal para inserir as horas do servidor e dos clientes.

### Versão Web

1.  Navegue até o diretório `source/ui/`.
2.  Abra o arquivo `index.html` em seu navegador web preferido.
3.  Utilize a interface para adicionar clientes e iniciar o processo de sincronização.
