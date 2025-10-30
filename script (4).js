class QuizGame {
  
  constructor() {
    // Perguntas Técnicas (20)
    this.techQuestions = [
      { question: "O que significa a sigla HTML?", options: ["HyperText Markup Language", "Home Tool Markup Language", "Hyper Tool Machine Language"], answer: 0, explanation: "HTML é a linguagem de marcação usada para estruturar conteúdo na web.", category: "Técnicas" },
      { question: "Qual destes NÃO é um sistema operacional?", options: ["Windows", "macOS", "Photoshop", "Linux"], answer: 2, explanation: "Photoshop é um software de edição de imagens, não um sistema operacional.", category: "Técnicas" },
      { question: "Qual linguagem é usada principalmente para estilizar páginas web?", options: ["HTML", "JavaScript", "CSS", "Python"], answer: 2, explanation: "CSS controla a aparência (cores, layout, fontes) das páginas.", category: "Técnicas" },
      { question: "O que a sigla 'CPU' significa?", options: ["Central Processing Unit", "Computer Power Unit", "Control Processing Unit"], answer: 0, explanation: "CPU é o processador — a unidade que executa as instruções do computador.", category: "Técnicas" },
      { question: "Qual destes é um banco de dados relacional?", options: ["MongoDB", "MySQL", "Redis", "Cassandra"], answer: 1, explanation: "MySQL é um SGBD relacional que usa tabelas и SQL.", category: "Técnicas" },
      { question: "Quem criou o JavaScript?", options: ["Brendan Eich", "James Gosling", "Bjarne Stroustrup", "Ken Thompson"], answer: 0, explanation: "Brendan Eich criou o JavaScript em 1995 enquanto trabalhava na Netscape.", category: "Técnicas" },
      { question: "O que é Git?", options: ["Uma linguagem de programação", "Um sistema de controle de versão", "Um framework CSS", "Um banco de dados"], answer: 1, explanation: "Git é um sistema distribuído de controle de versão.", category: "Técnicas" },
      { question: "Qual comando cria um novo ramo (branch) no Git?", options: ["git init", "git commit", "git branch <nome>", "git push"], answer: 2, explanation: "Use `git branch <nome>` para criar um branch; `git checkout` para trocar.", category: "Técnicas" },
      { question: "O que significa 'API'?", options: ["Application Programming Interface", "Applied Program Integration", "Automated Private Instance"], answer: 0, explanation: "API é a interface que permite que aplicações se comuniquem entre si.", category: "Técnicas" },
      { question: "Qual protocolo é usado para transferir páginas web?", options: ["FTP", "HTTP/HTTPS", "SMTP", "SSH"], answer: 1, explanation: "HTTP/HTTPS é o protocolo de transferência web.", category: "Técnicas" },
      { question: "Qual destes NÃO é um tipo de dado primitivo em JavaScript?", options: ["String", "Number", "Boolean", "Array"], answer: 3, explanation: "Array é um tipo de dado composto/objeto, não primitivo.", category: "Técnicas" },
      { question: "O que significa a sigla URL?", options: ["Uniform Resource Locator", "Universal Reference Link", "Unified Resource Location"], answer: 0, explanation: "URL é o endereço único que identifica um recurso na web.", category: "Técnicas" },
      { question: "Qual destas linguagens é compilada?", options: ["Python", "JavaScript", "C++", "PHP"], answer: 2, explanation: "C++ é compilada, enquanto as outras são interpretadas.", category: "Técnicas" },
      { question: "Qual empresa desenvolveu o sistema Android?", options: ["Apple", "Microsoft", "Google", "Amazon"], answer: 2, explanation: "Google desenvolveu o Android, adquirido em 2005.", category: "Técnicas" },
      { question: "O que é um firewall?", options: ["Um dispositivo de hardware", "Um software de segurança", "Ambos", "Nenhuma das opções"], answer: 2, explanation: "Firewall pode ser tanto hardware quanto software que protege redes.", category: "Técnicas" },
      { question: "Qual destes é um protocolo de email?", options: ["FTP", "HTTP", "SMTP", "TCP"], answer: 2, explanation: "SMTP é usado para envio de emails.", category: "Técnicas" },
      { question: "O que significa a sigla VPN?", options: ["Virtual Private Network", "Visual Private Network", "Virtual Public Network"], answer: 0, explanation: "VPN cria uma conexão segura e criptografada através de uma rede pública.", category: "Técnicas" },
      { question: "Qual destes NÃO é um navegador web?", options: ["Chrome", "Firefox", "Edge", "Photoshop"], answer: 3, explanation: "Photoshop é um editor de imagens, não um navegador.", category: "Técnicas" },
      { question: "Qual empresa criou o iPhone?", options: ["Samsung", "Apple", "Google", "Microsoft"], answer: 1, explanation: "Apple lançou o primeiro iPhone em 2007.", category: "Técnicas" },
      { question: "O que é um bug em programação?", options: ["Um recurso não documentado", "Um erro no código", "Um tipo de variável", "Uma funcionalidade extra"], answer: 1, explanation: "Bug é um erro ou defeito em um software que causa resultados inesperados.", category: "Técnicas" }
    ];

    // Perguntas de Matemática (20)
    this.mathQuestions = [
{ question: "Qual é a derivada de x²?", options: ["x", "2x", "x²", "2"], answer: 1, explanation: "A derivada de x² em relação a x é 2x.", category: "Matemática" },
{ question: "Quanto é 2 elevado à 5ª potência?", options: ["16", "32", "64", "128"], answer: 1, explanation: "2⁵ = 2×2×2×2×2 = 32.", category: "Matemática" },
{ question: "Qual é o perímetro de um quadrado de lado 6 cm?", options: ["12 cm", "18 cm", "24 cm", "36 cm"], answer: 2, explanation: "O perímetro é 4×lado = 4×6 = 24 cm.", category: "Matemática" },
{ question: "Quanto é 9 × 12?", options: ["96", "98", "108", "112"], answer: 2, explanation: "9×12 = 108.", category: "Matemática" },
{ question: "Qual é a área de um triângulo com base 10 cm e altura 8 cm?", options: ["40 cm²", "50 cm²", "80 cm²", "100 cm²"], answer: 0, explanation: "Área = (base×altura)/2 = (10×8)/2 = 40 cm².", category: "Matemática" },
{ question: "Qual é o valor de √81?", options: ["7", "8", "9", "10"], answer: 2, explanation: "A raiz quadrada de 81 é 9.", category: "Matemática" },
{ question: "Qual é a fração equivalente a 0,2?", options: ["1/2", "1/3", "1/4", "1/5"], answer: 3, explanation: "0,2 = 2/10 = 1/5.", category: "Matemática" },
{ question: "Qual é o volume de um cubo de aresta 3 cm?", options: ["9 cm³", "18 cm³", "27 cm³", "36 cm³"], answer: 2, explanation: "Volume do cubo = lado³ = 3³ = 27 cm³.", category: "Matemática" },
{ question: "Qual é o ângulo de um triângulo equilátero?", options: ["30°", "45°", "60°", "90°"], answer: 2, explanation: "Todos os ângulos de um triângulo equilátero são 60°.", category: "Matemática" },
{ question: "Qual é o inverso multiplicativo de 5?", options: ["1/2", "1/3", "1/4", "1/5"], answer: 3, explanation: "O inverso multiplicativo de 5 é 1/5.", category: "Matemática" },
{ question: "Quanto é 20% de 250?", options: ["25", "40", "50", "60"], answer: 2, explanation: "20% de 250 = (20/100)×250 = 50.", category: "Matemática" },
{ question: "Se f(x)=2x+3, qual é f(4)?", options: ["9", "10", "11", "12"], answer: 2, explanation: "f(4)=2×4+3=11.", category: "Matemática" },
{ question: "Qual é a soma dos primeiros 10 números naturais?", options: ["45", "50", "55", "60"], answer: 2, explanation: "Soma = (n(n+1))/2 = (10×11)/2 = 55.", category: "Matemática" },
{ question: "Qual é o logaritmo de 100 na base 10?", options: ["1", "2", "10", "100"], answer: 1, explanation: "log₁₀(100)=2, pois 10²=100.", category: "Matemática" },
{ question: "Qual é o determinante da matriz [[1,2],[3,4]]?", options: ["-2", "-1", "1", "2"], answer: 0, explanation: "Det=1×4-2×3=4-6=-2.", category: "Matemática" },
{ question: "Quanto é 12²?", options: ["124", "134", "144", "154"], answer: 2, explanation: "12²=144.", category: "Matemática" },
{ question: "Qual é a fórmula da área de um retângulo?", options: ["base+altura", "base/altura", "base×altura", "(base×altura)/2"], answer: 2, explanation: "Área do retângulo = base×altura.", category: "Matemática" },
{ question: "Qual é a raiz cúbica de 27?", options: ["2", "3", "4", "5"], answer: 1, explanation: "³√27=3.", category: "Matemática" },
{ question: "Qual é a equação da reta que passa pela origem com coeficiente angular 2?", options: ["y=x", "y=2x", "y=2x+1", "y=x+2"], answer: 1, explanation: "Reta: y=mx → y=2x.", category: "Matemática" },
{ question: "Qual é o maior divisor comum de 24 e 36?", options: ["6", "8", "12", "18"], answer: 2, explanation: "MDC(24,36)=12.", category: "Matemática" },
{ question: "Qual é a soma dos ângulos internos de um quadrilátero?", options: ["90°", "180°", "270°", "360°"], answer: 3, explanation: "Todo quadrilátero tem soma dos ângulos internos igual a 360°.", category: "Matemática" },
{ question: "O que caracteriza um triângulo retângulo?", options: ["Ter três lados iguais", "Ter um ângulo de 90°", "Ter todos ângulos agudos", "Ter um ângulo obtuso"], answer: 1, explanation: "Um triângulo retângulo possui um ângulo de 90°.", category: "Matemática" },
{ question: "O que significa dizer que duas figuras são semelhantes?", options: ["Têm a mesma área", "Têm ângulos iguais e lados proporcionais", "Têm lados iguais", "São congruentes"], answer: 1, explanation: "Figuras semelhantes têm ângulos iguais e lados proporcionais.", category: "Matemática" },
{ question: "Qual é o valor do número π (pi) aproximadamente?", options: ["2,14", "3,14", "4,14", "5,14"], answer: 1, explanation: "O valor aproximado de π é 3,14.", category: "Matemática" },
{ question: "Em estatística, o que é a média aritmética?", options: ["O valor mais frequente", "O valor do meio", "A soma dos valores dividida pela quantidade", "O maior valor"], answer: 2, explanation: "Média aritmética é a soma de todos os valores dividida pela quantidade de dados.", category: "Matemática" },
{ question: "Qual é a função do MMC (Mínimo Múltiplo Comum)?", options: ["Encontrar o maior múltiplo", "Encontrar o menor múltiplo comum entre números", "Somar múltiplos", "Encontrar divisores"], answer: 1, explanation: "O MMC é usado para encontrar o menor múltiplo comum entre dois ou mais números.", category: "Matemática" },
{ question: "O que é uma equação do 2º grau?", options: ["Equação que envolve apenas soma", "Equação polinomial de grau 2", "Equação com frações", "Equação com raízes"], answer: 1, explanation: "Equação do 2º grau é uma equação polinomial com grau máximo 2.", category: "Matemática" },
{ question: "Em uma progressão aritmética (PA), o que é a razão?", options: ["O primeiro termo", "A diferença entre termos consecutivos", "A soma de todos os termos", "O último termo"], answer: 1, explanation: "A razão da PA é a diferença constante entre dois termos consecutivos.", category: "Matemática" },
{ question: "Qual é a soma dos ângulos internos de um hexágono?", options: ["360°", "540°", "720°", "900°"], answer: 2, explanation: "Soma dos ângulos internos = (n-2)×180. Para n=6 → 4×180 = 720°.", category: "Matemática" },
{ question: "O que é uma função afim?", options: ["f(x) = ax² + bx + c", "f(x) = ax + b", "f(x) = a/x", "f(x) = log(x)"], answer: 1, explanation: "Função afim é dada por f(x) = ax + b.", category: "Matemática" },
{ question: "O que é a mediana em estatística?", options: ["O valor mais frequente", "O valor central da lista organizada", "A soma dos valores", "O maior valor"], answer: 1, explanation: "A mediana é o valor central quando os dados estão em ordem crescente.", category: "Matemática" },
{ question: "O que significa dizer que duas retas são paralelas?", options: ["Nunca se encontram", "Se cruzam em um ponto", "Formam ângulo de 90°", "Têm o mesmo comprimento"], answer: 0, explanation: "Retas paralelas nunca se encontram, mesmo prolongadas.", category: "Matemática" },
{ question: "O que significa dizer que duas retas são perpendiculares?", options: ["Se encontram em qualquer ponto", "Se encontram formando um ângulo de 90°", "Nunca se cruzam", "Têm comprimentos iguais"], answer: 1, explanation: "Retas perpendiculares se cruzam formando ângulos retos (90°).", category: "Matemática" },
{ question: "Qual é a soma dos ângulos internos de um pentágono?", options: ["360°", "540°", "720°", "900°"], answer: 1, explanation: "Soma = (n-2)×180. Para n=5 → 3×180 = 540°.", category: "Matemática" },
{ question: "O que é uma progressão geométrica (PG)?", options: ["Sequência que cresce em soma constante", "Sequência em que cada termo é obtido multiplicando o anterior por uma razão", "Sequência de números pares", "Sequência de múltiplos"], answer: 1, explanation: "Na PG, cada termo é obtido multiplicando o anterior pela razão.", category: "Matemática" },
{ question: "O que significa que dois números são proporcionais?", options: ["Têm a mesma soma", "Têm a mesma diferença", "Formam uma igualdade de razões", "São múltiplos de 10"], answer: 2, explanation: "Números proporcionais mantêm uma igualdade de razões, como a/b = c/d.", category: "Matemática" },
{ question: "Qual é o número de diagonais de um quadrilátero?", options: ["1", "2", "3", "4"], answer: 1, explanation: "Um quadrilátero tem 2 diagonais.", category: "Matemática" },
{ question: "O que é um ângulo raso?", options: ["90°", "120°", "180°", "360°"], answer: 2, explanation: "Ângulo raso é aquele que mede 180°.", category: "Matemática" },
{ question: "O que é um logaritmo?", options: ["Uma soma de expoentes", "O expoente que uma base deve ter para gerar certo número", "Um tipo de fração", "Uma raiz quadrada"], answer: 1, explanation: "Logaritmo é o expoente que uma base deve ser elevada para gerar determinado número.", category: "Matemática" },
{ question: "O que é uma matriz na matemática?", options: ["Uma tabela de números organizada em linhas e colunas", "Um número muito grande", "Uma função especial", "Um gráfico"], answer: 0, explanation: "Matriz é uma tabela de números organizada em linhas e colunas.", category: "Matemática" },

      { question: "Quanto é 7 x 8?", options: ["54", "56", "64", "72"], answer: 1, explanation: "7 multiplicado por 8 é igual a 56.", category: "Matemática" },
      { question: "Qual é a raiz quadrada de 144?", options: ["12", "14", "16", "18"], answer: 0, explanation: "12 x 12 = 144, portanto a raiz quadrada de 144 é 12.", category: "Matemática" },
      { question: "Quanto é 15% de 200?", options: ["15", "30", "45", "60"], answer: 1, explanation: "15% de 200 é calculado como (15/100) * 200 = 30.", category: "Matemática" },
      { question: "Qual é o resultado de 3² + 4²?", options: ["7", "14", "25", "49"], answer: 2, explanation: "3² = 9, 4² = 16, então 9 + 16 = 25.", category: "Matemática" },
      { question: "Quantos graus tem um triângulo equilátero?", options: ["60° cada ângulo", "90° cada ângulo", "120° cada ângulo", "180° no total"], answer: 0, explanation: "Em um triângulo equilátero, todos os ângulos são iguais a 60°.", category: "Matemática" },
      { question: "Qual é o próximo número na sequência: 2, 4, 6, 8, ...?", options: ["9", "10", "12", "14"], answer: 1, explanation: "É uma sequência de números pares: 2, 4, 6, 8, 10.", category: "Matemática" },
      { question: "Quanto é 5! (fatorial de 5)?", options: ["5", "25", "60", "120"], answer: 3, explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120.", category: "Matemática" },
      { question: "Qual é a fórmula para calcular a área de um círculo?", options: ["πr", "2πr", "πr²", "2πr²"], answer: 2, explanation: "A área de um círculo é calculada pela fórmula π multiplicado pelo raio ao quadrado (πr²).", category: "Matemática" },
      { question: "Quanto é 10³?", options: ["10", "100", "1000", "10000"], answer: 2, explanation: "10³ significa 10 × 10 × 10 = 1000.", category: "Matemática" },
      { question: "Qual é o resultado de 18 ÷ 3 × 2?", options: ["3", "6", "12", "18"], answer: 2, explanation: "18 ÷ 3 = 6, então 6 × 2 = 12.", category: "Matemática" },
      { question: "Quantos lados tem um heptágono?", options: ["5", "6", "7", "8"], answer: 2, explanation: "Heptágono é um polígono de 7 lados.", category: "Matemática" },
      { question: "Qual é o MMC de 4 e 6?", options: ["2", "6", "12", "24"], answer: 2, explanation: "Mínimo Múltiplo Comum de 4 e 6 é 12.", category: "Matemática" },
      { question: "Quanto é 0.75 em forma de fração?", options: ["1/4", "1/2", "3/4", "4/5"], answer: 2, explanation: "0.75 equivale a 75/100 que simplificado é 3/4.", category: "Matemática" },
      { question: "Qual é o resultado de 7² - 5²?", options: ["4", "14", "24", "44"], answer: 2, explanation: "7² = 49, 5² = 25, então 49 - 25 = 24.", category: "Matemática" },
      { question: "Quantos centímetros tem um metro?", options: ["10", "100", "1000", "10000"], answer: 1, explanation: "1 metro = 100 centímetros.", category: "Matemática" },
      { question: "Qual é o dobro de 2⁴?", options: ["4", "8", "16", "32"], answer: 3, explanation: "2⁴ = 16, o dobro de 16 é 32.", category: "Matemática" },
      { question: "Quanto é 1/3 de 90?", options: ["15", "30", "45", "60"], answer: 1, explanation: "1/3 de 90 é 90 ÷ 3 = 30.", category: "Matemática" },
      { question: "Qual é a média aritmética de 10, 20 e 30?", options: ["15", "20", "25", "30"], answer: 1, explanation: "(10 + 20 + 30) ÷ 3 = 60 ÷ 3 = 20.", category: "Matemática" }
    ];

    // Perguntas de História (20)
    this.historyQuestions = [
{ question: "Em que ano o Brasil declarou independência de Portugal?", options: ["1808", "1822", "1889", "1500"], answer: 1, explanation: "A independência do Brasil foi proclamada em 7 de setembro de 1822 por Dom Pedro I.", category: "História", Image: "assets/independencia.png" },

{ question: "Quem foi o primeiro presidente do Brasil?", options: ["Dom Pedro II", "Deodoro da Fonseca", "Getúlio Vargas", "Marechal Floriano Peixoto"], answer: 1, explanation: "Deodoro da Fonseca foi o primeiro presidente, após a Proclamação da República em 1889.", category: "História" },

{ question: "Qual civilização construiu as pirâmides de Gizé?", options: ["Maias", "Astecas", "Egípcios", "Romanos"], answer: 2, explanation: "As pirâmides foram construídas pelos egípcios antigos como túmulos para faraós.", category: "História", image: "images/piramide.jpg" },

{ question: "Quem foi Tiradentes?", options: ["Um bandeirante", "Líder da Inconfidência Mineira", "Imperador do Brasil", "Presidente da República"], answer: 1, explanation: "Tiradentes foi o líder da Inconfidência Mineira, movimento contra os impostos de Portugal.", category: "História" },

{ question: "Qual foi o tratado que dividiu as terras do 'Novo Mundo' entre Portugal e Espanha?", options: ["Tratado de Utrecht", "Tratado de Madri", "Tratado de Tordesilhas", "Tratado de Versalhes"], answer: 2, explanation: "O Tratado de Tordesilhas (1494) dividiu as terras descobertas entre Portugal e Espanha.", category: "História", image: "images/tordesilhas.png" },

{ question: "Quem foi conhecido como o 'pai dos pobres' no Brasil?", options: ["Juscelino Kubitschek", "Getúlio Vargas", "Dom Pedro II", "Collor"], answer: 1, explanation: "Getúlio Vargas ficou conhecido como 'pai dos pobres' devido às leis trabalhistas.", category: "História" },

{ question: "Em que ano ocorreu a Proclamação da República no Brasil?", options: ["1822", "1889", "1930", "1988"], answer: 1, explanation: "A Proclamação da República aconteceu em 15 de novembro de 1889.", category: "História" },

{ question: "Quem foi o imperador do Brasil durante a independência?", options: ["Dom Pedro I", "Dom Pedro II", "Deodoro da Fonseca", "Getúlio Vargas"], answer: 0, explanation: "Dom Pedro I proclamou a independência do Brasil em 1822.", category: "História" },

{ question: "O que foi a Revolução Francesa?", options: ["Movimento artístico", "Revolta contra a monarquia", "Guerra mundial", "Abolição da escravidão"], answer: 1, explanation: "A Revolução Francesa (1789) foi uma revolta contra a monarquia absoluta e os privilégios da nobreza.", category: "História", image: "images/revolucao-francesa.jpg" },

{ question: "Quem descobriu o Brasil em 1500?", options: ["Cristóvão Colombo", "Dom Pedro I", "Pedro Álvares Cabral", "Américo Vespúcio"], answer: 2, explanation: "Pedro Álvares Cabral chegou ao Brasil em 22 de abril de 1500.", category: "História" },

      { question: "Em que ano o Brasil foi descoberto?", options: ["1492", "1500", "1520", "1540"], answer: 1, explanation: "Pedro Álvares Cabral chegou ao Brasil em 22 de abril de 1500.", category: "História" },
      { question: "Quem proclamou a Independência do Brasil?", options: ["Dom Pedro I", "Dom Pedro II", "Dom João VI", "Tiradentes"], answer: 0, explanation: "Dom Pedro I proclamou a independência do Brasil em 7 de setembro de 1822.", category: "História" },
      { question: "Qual foi o principal produto econômico do Brasil no período colonial?", options: ["Café", "Ouro", "Açúcar", "Algodão"], answer: 2, explanation: "O açúcar foi a base da economia colonial brasileira, principalmente no Nordeste.", category: "História" },
      { question: "Em que ano a Segunda Guerra Mundial terminou?", options: ["1943", "1945", "1947", "1950"], answer: 1, explanation: "A Segunda Guerra Mundial terminou em 1945 com a rendição da Alemanha e do Japão.", category: "História" },
      { question: "Quem foi o primeiro presidente do Brasil?", options: ["Getúlio Vargas", "Deodoro da Fonseca", "Prudente de Morais", "Campos Sales"], answer: 1, explanation: "Marechal Deodoro da Fonseca foi o primeiro presidente do Brasil, de 1889 a 1891.", category: "História" },
      { question: "Qual civilização construiu as pirâmides do Egito?", options: ["Romanos", "Gregos", "Egípcios", "Astecas"], answer: 2, explanation: "As pirâmides foram construídas pelos antigos egípcios como túmulos para os faraós.", category: "História" },
      { question: "Em que século o Brasil foi colonizado pelos portugueses?", options: ["Século XIV", "Século XV", "Século XVI", "Século XVII"], answer: 2, explanation: "A colonização portuguesa no Brasil começou no século XVI, após a descoberta em 1500.", category: "História" },
      { question: "Quem pintou a Mona Lisa?", options: ["Michelangelo", "Leonardo da Vinci", "Picasso", "Van Gogh"], answer: 1, explanation: "A Mona Lisa foi pintada por Leonardo da Vinci entre 1503 и 1506.", category: "História" },
      { question: "Qual foi o último imperador do Brasil?", options: ["Dom Pedro I", "Dom Pedro II", "Dom João VI", "Dom Miguel I"], answer: 1, explanation: "Dom Pedro II foi o último imperador do Brasil, deposto pela Proclamação da República em 1889.", category: "História" },
      { question: "O que foi a Revolução Industrial?", options: ["Revolução agrícola", "Transição para processos de manufatura", "Revolução política", "Movimento artístico"], answer: 1, explanation: "A Revolução Industrial foi a transição para novos processos de manufatura no período de 1760 a 1840.", category: "História" },
      { question: "Quem descobriu o caminho marítimo para as Índias?", options: ["Cristóvão Colombo", "Pedro Álvares Cabral", "Vasco da Gama", "Fernão de Magalhães"], answer: 2, explanation: "Vasco da Gama descobriu o caminho marítimo para as Índias em 1498.", category: "História" },
      { question: "Em que ano ocorreu a Proclamação da República no Brasil?", options: ["1822", "1889", "1891", "1900"], answer: 1, explanation: "A Proclamação da República ocorreu em 15 de novembro de 1889.", category: "História" },
      { question: "Quem foi o líder da Inconfidência Mineira?", options: ["Tiradentes", "Dom Pedro I", "Deodoro da Fonseca", "Getúlio Vargas"], answer: 0, explanation: "Joaquim José da Silva Xavier, o Tiradentes, foi o líder da Inconfidência Mineira.", category: "História" },
      { question: "Qual foi o período da Ditadura Militar no Brasil?", options: ["1954-1964", "1964-1985", "1970-1980", "1980-1990"], answer: 1, explanation: "A Ditadura Militar no Brasil durou de 1964 a 1985.", category: "História" },
      { question: "Quem foi a primeira mulher presidente do Brasil?", options: ["Marina Silva", "Dilma Rousseff", "Roseana Sarney", "Ruth Cardoso"], answer: 1, explanation: "Dilma Rousseff foi a primeira mulher presidente do Brasil, de 2011 a 2016.", category: "História" },
      { question: "Qual país colonizou o Brasil?", options: ["Espanha", "Portugal", "França", "Holanda"], answer: 1, explanation: "O Brasil foi colonizado por Portugal de 1500 até sua independência em 1822.", category: "História" },
      { question: "O que foi o Apartheid?", options: ["Sistema de segregação racial", "Movimento artístico", "Sistema econômico", "Guerra civil"], answer: 0, explanation: "Apartheid foi um sistema de segregação racial implementado na África do Sul.", category: "História" },
      { question: "Quem foi o primeiro homem a pisar na Lua?", options: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "John Glenn"], answer: 1, explanation: "Neil Armstrong foi o primeiro homem a pisar na Lua em 20 de julho de 1969.", category: "História" },
      { question: "Qual foi o principal acontecimento do século XX?", options: ["Revolução Francesa", "Primeira Guerra Mundial", "Queda do Muro de Berlim", "Todos os anteriores"], answer: 3, explanation: "Todos foram acontecimentos importantes do século XX, cada um com seu impacto histórico.", category: "História" },
      { question: "Em que ano terminou a Primeira Guerra Mundial?", options: ["1914", "1916", "1918", "1920"], answer: 2, explanation: "A Primeira Guerra Mundial terminou em 11 de novembro de 1918.", category: "História" }
    ];

    // Perguntas de Português (20)
    this.portugueseQuestions = [
{ question: "Qual é o plural de 'flor'?", options: ["flores", "flors", "flore", "floras"], answer: 0, explanation: "O plural de 'flor' é 'flores'.", category: "Português" },
{ question: "Qual destas palavras é um substantivo?", options: ["correr", "feliz", "cachorro", "rápido"], answer: 2, explanation: "'Cachorro' é um substantivo comum.", category: "Português" },
{ question: "Qual é o antônimo de 'grande'?", options: ["pequeno", "alto", "gordo", "forte"], answer: 0, explanation: "Antônimo de grande é pequeno.", category: "Português" },
{ question: "A palavra 'livro' é um substantivo...", options: ["próprio", "comum", "adjetivo", "verbo"], answer: 1, explanation: "'Livro' é substantivo comum.", category: "Português" },
{ question: "Qual destas palavras é um verbo?", options: ["bonito", "correr", "feliz", "mesa"], answer: 1, explanation: "'Correr' indica ação, portanto é verbo.", category: "Português" },
{ question: "O que é uma vogal?", options: ["A, E, I, O, U", "Letras B, C, D", "Todos os sons fortes", "Letras duplicadas"], answer: 0, explanation: "As vogais são A, E, I, O e U.", category: "Português" },
{ question: "Qual destas palavras é escrita com acento?", options: ["cafe", "café", "pao", "mesa"], answer: 1, explanation: "'Café' tem acento agudo na última sílaba.", category: "Português" },
{ question: "Qual é o feminino de 'tio'?", options: ["tios", "tia", "tias", "tinho"], answer: 1, explanation: "O feminino de 'tio' é 'tia'.", category: "Português" },
{ question: "Qual é o aumentativo de 'menino'?", options: ["meninão", "menininho", "menininha", "meninar"], answer: 0, explanation: "O aumentativo de 'menino' é 'meninão'.", category: "Português" },
{ question: "Qual destas frases está correta?", options: ["Nós vai à escola", "Eu vai brincar", "Nós vamos à escola", "Eles vai jogar"], answer: 2, explanation: "O correto é 'Nós vamos à escola'.", category: "Português" },
{ question: "O que é um adjetivo?", options: ["Palavra que indica ação", "Palavra que indica objeto", "Palavra que caracteriza o substantivo", "Palavra que substitui substantivo"], answer: 2, explanation: "Adjetivo é a palavra que dá característica ao substantivo.", category: "Português" },
{ question: "Qual é o sinônimo de 'feliz'?", options: ["triste", "alegre", "chato", "fraco"], answer: 1, explanation: "Sinônimo de 'feliz' é 'alegre'.", category: "Português" },
{ question: "Qual destas palavras é oxítona?", options: ["mesa", "árvore", "café", "cachorro"], answer: 2, explanation: "'Café' é oxítona, pois tem a última sílaba tônica.", category: "Português" },
{ question: "Qual é o plural de 'cão'?", options: ["caons", "caões", "cães", "cãos"], answer: 2, explanation: "O plural de 'cão' é 'cães'.", category: "Português" },
{ question: "Qual destas palavras é um pronome pessoal?", options: ["eu", "rápido", "bola", "verde"], answer: 0, explanation: "'Eu' é um pronome pessoal do caso reto.", category: "Português" },
{ question: "Qual é a forma correta: 'a gente vamos' ou 'a gente vai'?", options: ["a gente vamos", "a gente vai"], answer: 1, explanation: "O correto é 'a gente vai'.", category: "Português" },
{ question: "Qual é o aumentativo de 'casa'?", options: ["casinha", "casebre", "casarão", "casamento"], answer: 2, explanation: "O aumentativo de 'casa' é 'casarão'.", category: "Português" },
{ question: "Qual palavra completa: 'O ____ caiu no chão.'?", options: ["livro", "correr", "feliz", "rápido"], answer: 0, explanation: "'Livro' completa corretamente a frase.", category: "Português" },
{ question: "Qual destas palavras indica ação?", options: ["comer", "mesa", "alto", "verde"], answer: 0, explanation: "'Comer' é um verbo, portanto indica ação.", category: "Português" },
{ question: "Qual destas frases usa pontuação corretamente?", options: ["Oi tudo bem?", "Oi, tudo bem?", "Oi tudo, bem?", "Oi tudo bem."], answer: 1, explanation: "O correto é 'Oi, tudo bem?'", category: "Português" },

      { question: "Quantas letras tem o alfabeto português?", options: ["23", "24", "25", "26"], answer: 3, explanation: "O alfabeto português tem 26 letras, incluindo K, W e Y.", category: "Português" },
      { question: "Qual é o plural de 'cidadão'?", options: ["cidadãos", "cidadães", "cidadões", "cidadães"], answer: 0, explanation: "O plural de cidadão is cidadãos.", category: "Português" },
      { question: "Qual destas palavras é um advérbio?", options: ["casa", "rapidamente", "feliz", "correr"], answer: 1, explanation: "'Rapidamente' é um advérbio de modo.", category: "Português" },
      { question: "Qual é o antônimo de 'alegre'?", options: ["contente", "triste", "feliz", "animado"], answer: 1, explanation: "O antônimo de alegre é triste.", category: "Português" },
      { question: "Quantas sílabas tem a palavra 'paralelepípedo'?", options: ["6", "7", "8", "9"], answer: 2, explanation: "pa-ra-le-le-pí-pe-do (8 sílabas).", category: "Português" },
      { question: "Qual destas palavras é acentuada pela regra da proparoxítona?", options: ["médico", "caneta", "livro", "casa"], answer: 0, explanation: "'Médico' é proparoxítona (penúltima sílaba tônica).", category: "Português" },
      { question: "Qual é o feminino de 'ator'?", options: ["atriz", "atora", "atrizes", "atores"], answer: 0, explanation: "O feminino de ator é atriz.", category: "Português" },
      { question: "Qual destes é um verbo irregular?", options: ["amar", "comer", "partir", "ser"], answer: 3, explanation: "'Ser' é um verbo irregular, pois não segue um padrão regular de conjugação.", category: "Português" },
      { question: "O que é uma metáfora?", options: ["Comparação usando 'como' ou 'qual'", "Figura de linguagem que atribui características humanas a seres inanimados", "Figura de linguagem que usa uma palavra com sentido diferente do literal", "Repetição de sounds consonantais"], answer: 2, explanation: "Metáfora é uma figura de linguagem que usa uma palavra com sentido diferente do literal.", category: "Português" },
      { question: "Qual destas palavras é oxítona?", options: ["árvore", "caneta", "café", "mesa"], answer: 2, explanation: "'Café' é oxítona (última sílaba tônica).", category: "Português" },
      { question: "Qual é o aumentativo de 'casa'?", options: ["casebre", "casinha", "casão", "caseiro"], answer: 2, explanation: "O aumentativo de casa é casão.", category: "Português" },
      { question: "Qual destas palavras não tem acento gráfico?", options: ["órgão", "pássaro", "ônibus", "album"], answer: 3, explanation: "'Álbum' se escreve com acento, então a resposta correta é 'album' (forma incorreta).", category: "Português" },
      { question: "O que é uma oração subordinada?", options: ["Oração que não depende de outra", "Oração que depende da principal", "Oração sem verbo", "Oração interrogativa"], answer: 1, explanation: "Oração subordinada é aquela que depende sintaticamente de uma oração principal.", category: "Português" },
      { question: "Qual é o sinônimo de 'feliz'?", options: ["triste", "alegre", "raivoso", "calmo"], answer: 1, explanation: "Sinônimo de feliz é alegre.", category: "Português" },
      { question: "Quantas vogais tem o alfabeto português?", options: ["5", "6", "7", "8"], answer: 0, explanation: "O alfabeto português tem 5 vogais: A, E, I, O, U.", category: "Português" },
      { question: "Qual destas palavras é um substantivo comum?", options: ["Brasil", "Maria", "cachorro", "São Paulo"], answer: 2, explanation: "'Cachorro' é um substantivo comum, os outros são próprios.", category: "Português" },
      { question: "Qual é a classificação da palavra 'e'?", options: ["Artigo", "Preposição", "Conjunção", "Advérbio"], answer: 2, explanation: "'E' é uma conjunção aditiva.", category: "Português" },
      { question: "Qual destes é um período composto?", options: ["Ele estudou.", "Choveu muito.", "Ele estudou e passou no exame.", "A menina bonita"], answer: 2, explanation: "'Ele estudou e passou no exame' é um período composto por coordenação.", category: "Português" },
      { question: "O que é uma crônica?", options: ["Texto jornalístico opinativo", "Texto literário narrativo curto", "Texto científico", "Texto publicitário"], answer: 1, explanation: "Crônica é um texto literário narrativo breve, sobre assuntos do cotidiano.", category: "Português" },
      { question: "Qual destes autores escreveu 'Dom Casmurro'?", options: ["Machado de Assis", "José de Alencar", "Lima Barreto", "Graciliano Ramos"], answer: 0, explanation: "'Dom Casmurro' foi escrito por Machado de Assis.", category: "Português" }
    ];

    // Perguntas de Conhecimentos Gerais (20)
    this.generalQuestions = [
      { question: "Qual é a capital da Austrália?", options: ["Sydney", "Melbourne", "Camberra", "Brisbane"], answer: 2, explanation: "A capital da Austrália é Camberra.", category: "Conhecimentos Gerais" },
{ question: "Quem foi Albert Einstein?", options: ["Físico", "Médico", "Matemático", "Engenheiro"], answer: 0, explanation: "Einstein foi um físico famoso pela teoria da relatividade.", category: "Conhecimentos Gerais" },
{ question: "Qual é o país da Torre Eiffel?", options: ["Itália", "Espanha", "França", "Alemanha"], answer: 2, explanation: "A Torre Eiffel fica em Paris, França.", category: "Conhecimentos Gerais" },
{ question: "Quem foi o descobridor da penicilina?", options: ["Newton", "Pasteur", "Fleming", "Darwin"], answer: 2, explanation: "Alexander Fleming descobriu a penicilina em 1928.", category: "Conhecimentos Gerais" },
{ question: "Qual é o maior deserto do mundo?", options: ["Saara", "Kalahari", "Gobi", "Antártico"], answer: 3, explanation: "O maior deserto é o Antártico.", category: "Conhecimentos Gerais" },
{ question: "Qual é a moeda do Japão?", options: ["Won", "Yuan", "Iene", "Dólar"], answer: 2, explanation: "A moeda japonesa é o iene (¥).", category: "Conhecimentos Gerais" },
{ question: "Quem escreveu 'A Odisséia'?", options: ["Homero", "Platão", "Sófocles", "Aristóteles"], answer: 0, explanation: "A Odisséia é atribuída a Homero.", category: "Conhecimentos Gerais" },
{ question: "Qual é a montanha mais alta do mundo?", options: ["Everest", "K2", "Kilimanjaro", "Aconcágua"], answer: 0, explanation: "Monte Everest, com 8.849 metros.", category: "Conhecimentos Gerais" },
{ question: "Qual é o órgão responsável por bombear sangue?", options: ["Pulmão", "Fígado", "Coração", "Rim"], answer: 2, explanation: "O coração bombeia o sangue.", category: "Conhecimentos Gerais" },
{ question: "Qual é o animal símbolo da Austrália?", options: ["Canguru", "Coala", "Ema", "Diabo-da-Tasmânia"], answer: 0, explanation: "O canguru é símbolo australiano.", category: "Conhecimentos Gerais" },
{ question: "Qual é o menor país do mundo?", options: ["Mônaco", "Malta", "Vaticano", "San Marino"], answer: 2, explanation: "O Vaticano é o menor país.", category: "Conhecimentos Gerais" },
{ question: "Quem inventou a lâmpada elétrica?", options: ["Thomas Edison", "Nikola Tesla", "Benjamin Franklin", "James Watt"], answer: 0, explanation: "Thomas Edison é creditado como o inventor da lâmpada elétrica.", category: "Conhecimentos Gerais" },
{ question: "Qual é a língua mais falada no mundo?", options: ["Inglês", "Mandarim", "Espanhol", "Hindi"], answer: 1, explanation: "Mandarim é a língua nativa mais falada do mundo.", category: "Conhecimentos Gerais" },
{ question: "Em que continente fica a Argentina?", options: ["América", "Ásia", "Europa", "África"], answer: 0, explanation: "A Argentina está na América do Sul.", category: "Conhecimentos Gerais" },
{ question: "Qual é o planeta mais próximo do Sol?", options: ["Mercúrio", "Vênus", "Terra", "Marte"], answer: 0, explanation: "Mercúrio é o planeta mais próximo do Sol.", category: "Conhecimentos Gerais" },
{ question: "Quem pintou 'A Noite Estrelada'?", options: ["Van Gogh", "Picasso", "Monet", "Da Vinci"], answer: 0, explanation: "A obra foi pintada por Vincent van Gogh.", category: "Conhecimentos Gerais" },
{ question: "Qual é o principal gás do ar?", options: ["Oxigênio", "Nitrogênio", "Hidrogênio", "Dióxido de Carbono"], answer: 1, explanation: "O ar tem 78% de nitrogênio.", category: "Conhecimentos Gerais" },
{ question: "Qual é o maior rio do mundo em volume de água?", options: ["Nilo", "Amazonas", "Yangtzé", "Mississippi"], answer: 1, explanation: "O rio Amazonas tem o maior volume de água.", category: "Conhecimentos Gerais" },
{ question: "Quem foi o autor de 'Os Lusíadas'?", options: ["Camões", "Fernando Pessoa", "Gil Vicente", "Eça de Queirós"], answer: 0, explanation: "A epopeia 'Os Lusíadas' foi escrita por Luís de Camões.", category: "Conhecimentos Gerais" },
{ question: "Qual é o continente mais populoso?", options: ["África", "América", "Europa", "Ásia"], answer: 3, explanation: "A Ásia é o continente mais populoso do mundo.", category: "Conhecimentos Gerais" },

      { question: "Qual é o maior planeta do sistema solar?", options: ["Terra", "Júpiter", "Saturno", "Netuno"], answer: 1, explanation: "Júpiter é o maior planeta; seu diâmetro supera o da Terra em ~11x.", category: "Conhecimentos Gerais" },
      { question: "Quem wrote 'Dom Quixote'?", options: ["Miguel de Cervantes", "William Shakespeare", "Machado de Assis", "Gabriel García Márquez"], answer: 0, explanation: "Publicado por Cervantes em 1605 (parte I).", category: "Conhecimentos Gerais" },
      { question: "Qual é a capital do Canadá?", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], answer: 2, explanation: "Ottawa é a capital; Toronto é a maior cidade.", category: "Conhecimentos Gerais" },
      { question: "Em que ano o homem pisou na Lua pela primeira vez?", options: ["1965", "1969", "1972", "1958"], answer: 1, explanation: "Apollo 11 pousou em 20/07/1969.", category: "Conhecimentos Gerais" },
      { question: "Qual é o elemento químico com símbolo 'O'?", options: ["Ouro", "Ósmio", "Oxigênio", "Oganésson"], answer: 2, explanation: "O é Oxigênio.", category: "Conhecimentos Gerais" },
      { question: "Qual é o maior oceano do planeta?", options: ["Pacífico", "Atlântico", "Índico", "Ártico"], answer: 0, explanation: "O Pacífico é o maior e mais profundo.", category: "Conhecimentos Gerais" },
      { question: "Qual é a capital da França?", options: ["Paris", "Lyon", "Marselha", "Nice"], answer: 0, explanation: "Paris, a Cidade Luz.", category: "Conhecimentos Gerais" },
      { question: "Quem pintou a Mona Lisa?", options: ["Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh", "Claude Monet"], answer: 0, explanation: "Leonardo da Vinci.", category: "Conhecimentos Gerais" },
      { question: "Qual é o menor número primo?", options: ["2", "1", "3", "0"], answer: 0, explanation: "2 é o único primo par.", category: "Conhecimentos Gerais" },
      { question: "Qual gás as plantas absorvem?", options: ["Oxigênio", "Dióxido de carbono", "Nitrogênio", "Hidrogênio"], answer: 1, explanation: "Usam CO₂ na fotossíntese.", category: "Conhecimentos Gerais" },
      { question: "Em que continente fica o Egito?", options: ["África", "Ásia", "Europa", "América"], answer: 0, explanation: "Norte da África.", category: "Conhecimentos Gerais" },
      { question: "Quantos dias tem uma semana?", options: ["5", "6", "7", "8"], answer: 2, explanation: "7 dias.", category: "Conhecimentos Gerais" },
      { question: "Maior animal do mundo?", options: ["Elefante", "Baleia Azul", "Tubarão Branco", "Girafa"], answer: 1, explanation: "Baleia azul.", category: "Conhecimentos Gerais" },
      { question: "Capital da Itália?", options: ["Milão", "Veneza", "Roma", "Florença"], answer: 2, explanation: "Roma.", category: "Conhecimentos Gerais" },
      { question: "Quantos lados tem um quadrado?", options: ["3", "4", "5", "6"], answer: 1, explanation: "4 lados iguais.", category: "Conhecimentos Gerais" },
      { question: "Metal mais caro?", options: ["Ouro", "Prata", "Platina", "Ródio"], answer: 3, explanation: "Ródio.", category: "Conhecimentos Gerais" },
      { question: "País mais populoso?", options: ["Índia", "Estados Unidos", "China", "Indonésia"], answer: 2, explanation: "China >1,4 bi.", category: "Conhecimentos Gerais" },
      { question: "Moeda do Brasil?", options: ["Peso", "Real", "Dólar", "Euro"], answer: 1, explanation: "Real.", category: "Conhecimentos Gerais" },
      { question: "Quantos meses têm 31 dias?", options: ["5", "6", "7", "8"], answer: 2, explanation: "7 meses: janeiro, março, maio, julho, agosto, outubro e dezembro.", category: "Conhecimentos Gerais" }
    ];

    this.totalQuestions = 10;
    this.currentQuestion = 0;
    this.score = 0;
    this.timeLeft = 20;
    this.timer = null;
    this.selectedQuestions = [];
    this.comboCount = 0;
    this.comboMultiplier = 1;
    this.comboIcon = document.getElementById('combo-icon');
    this.comboText = document.getElementById('combo-text');
    this.selectedAvatar = null;


    // Adicionar propriedades para rastrear desempenho por categoria
    this.categoryStats = {
      "Técnicas": { correct: 0, total: 0 },
      "Matemática": { correct: 0, total: 0 },
      "História": { correct: 0, total: 0 },
      "Português": { correct: 0, total: 0 },
      "Conhecimentos Gerais": { correct: 0, total: 0 }
    };

    this.startScreen = document.getElementById('start-screen');
    this.quizApp = document.getElementById('quiz-app');
    this.resultScreen = document.getElementById('result-screen');
    this.questionEl = document.getElementById('question-text');
    this.optionsContainer = document.getElementById('options-container');
    this.actionBtn = document.getElementById('action-btn');
    this.scoreDisplay = document.querySelector('#score-display span');
    this.progressBar = document.querySelector('.progress-bar');
    this.currentQuestionEl = document.getElementById('current-question');
    this.totalQuestionsEl = document.getElementById('total-questions');
    this.timerEl = document.getElementById('timer');
    this.questionImage = document.getElementById('question-image');
    this.notification = document.getElementById('notification');
    this.finalScoreEl = document.getElementById('final-score');
    this.resultMessageEl = document.getElementById('result-message');
    this.startBtn = document.getElementById('start-btn');
    this.restartBtn = document.getElementById('restart-btn');
    this.newQuizBtn = document.getElementById('new-quiz-btn');
    this.explanationEl = document.getElementById('explanation');
    this.playerNameInput = document.getElementById('player-name');
    this.playerGradeInput = document.getElementById('player-grade');
    this.playerGrade = "";
    this.rankingEl = document.getElementById('ranking');
    this.playerName = "";
    this.clearRankingBtn = document.getElementById('clear-ranking-btn');
    this.toggleRankingBtn = document.getElementById('toggle-ranking-btn');
    const avatarOptions = document.querySelectorAll('.avatar-option');
avatarOptions.forEach(option => {
  option.addEventListener('click', () => {
    avatarOptions.forEach(o => o.classList.remove('selected'));
    option.classList.add('selected');
    this.selectedAvatar = option.dataset.avatar;
  });
});


    this.correctSound = document.getElementById('correct-sound');
    this.wrongSound = document.getElementById('wrong-sound');
    this.levelUpSound = document.getElementById('levelup-sound');
    this.startSound = document.getElementById('start-sound');

    this.startBtn.addEventListener('click', () => this.startQuiz());
    this.restartBtn.addEventListener('click', () => this.restartQuiz());
    this.newQuizBtn.addEventListener('click', () => this.newQuiz());
    this.actionBtn.addEventListener('click', () => this.handleAction());
    this.clearRankingBtn.addEventListener('click', () => this.clearRanking());
    this.toggleRankingBtn.addEventListener('click', () => this.toggleRanking());

     this.quickAnswers = 0;
    this.maxCombo = 0;
    this.correctCount = 0;
    this.consecutiveCorrect = 0;
    this.totalGameStart = 0;
    this.totalGameTime = 0;
    this.questionStartTime = 0;

    this.loadRanking();
  }

  toggleRanking() {
    this.rankingEl.classList.toggle('collapsed');
    const isCollapsed = this.rankingEl.classList.contains('collapsed');
    this.toggleRankingBtn.textContent = isCollapsed ? '▼' : '▲';
  }

  startQuiz() {
  // Garante que os inputs existem (fallback caso não tenham sido setados no constructor)
  this.playerNameInput  = this.playerNameInput  || document.getElementById('player-name');
  this.playerGradeInput = this.playerGradeInput || document.getElementById('player-grade');

  // Checagens de existência dos campos no HTML (evita erro de .value em undefined)
  if (!this.playerNameInput) {
    alert('Campo de nome (#player-name) não encontrado no HTML da tela inicial.');
    return;
  }
  if (!this.playerGradeInput) {
    alert('Campo de série (#player-grade) não encontrado no HTML da tela inicial.');
    return;
  }

  const name  = (this.playerNameInput.value  || '').trim();
  const grade = (this.playerGradeInput.value || '').trim();

  if (!name && !grade) {
    alert('Por favor, digite seu nome e sua série antes de começar!');
    return;
  }
  if (!name) {
    alert('Por favor, digite seu nome antes de começar!');
    return;
  }
  if (!grade) {
    alert('Por favor, digite sua série (ex.: 1º ano) antes de começar!');
    return;
  }

  this.playerName  = name;
  this.playerGrade = grade;

  try { this.startSound.play(); } catch {}

  this.startScreen.style.display = 'none';
  this.quizApp.style.display = 'block';
  this.selectRandomQuestions();
  this.resetGame();
  this.totalGameStart = Date.now();
  

  this.startScreen.style.display = 'none';
  this.quizApp.style.display = 'block';
  this.startSound.play();
  this.resetGame();
  this.loadQuestions();
  this.showQuestion();


}


  selectRandomQuestions() {
  // Usar Fisher-Yates em vez de sort random para melhor aleatoriedade
  const fisherYates = (arr) => {
    const array = [...arr];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  // Embaralhar
  const shuffledTech        = fisherYates(this.techQuestions);
  const shuffledMath        = fisherYates(this.mathQuestions);
  const shuffledHistory     = fisherYates(this.historyQuestions);
  const shuffledPortuguese  = fisherYates(this.portugueseQuestions);
  const shuffledGeneral     = fisherYates(this.generalQuestions);

  // Selecionar quantidades por categoria
  const selectedTech        = shuffledTech.slice(0, 2);
  const selectedMath        = shuffledMath.slice(0, 5);
  const selectedHistory     = shuffledHistory.slice(0, 6);
  const selectedPortuguese  = shuffledPortuguese.slice(0, 4);
  const selectedGeneral     = shuffledGeneral.slice(0, 3);

  // Combinar e embaralhar de novo
  const allQuestions = [
    ...selectedTech,
    ...selectedMath,
    ...selectedHistory,
    ...selectedPortuguese,
    ...selectedGeneral
  ];
  
  this.selectedQuestions = fisherYates(allQuestions);
  this.totalQuestionsEl.textContent = this.selectedQuestions.length;
}


  resetGame() {
    this.currentQuestion = 0;
    this.score = 0;
    this.timeLeft = 15;
    this.comboCount = 0;
    this.comboMultiplier = 1;
    this.hideCombo();
    clearInterval(this.timer);
    this.quickAnswers = 0;
    this.maxCombo = 0;
    this.correctCount = 0;
    this.consecutiveCorrect = 0;
    this.totalGameTime = 0;
    
    // Resetar estatísticas de categoria
    for (const category in this.categoryStats) {
      this.categoryStats[category].correct = 0;
      this.categoryStats[category].total = 0;
    }
    
    this.updateScore();
    this.showQuestion();
  }

  showQuestion() {
    this.explanationEl.classList.remove('show');
    this.explanationEl.textContent = '';

    if (this.currentQuestion >= this.selectedQuestions.length) { this.showResults(); return; }

    const question = this.selectedQuestions[this.currentQuestion];
    this.questionEl.textContent = question.question;
    this.optionsContainer.innerHTML = '';

    if (question.image) {
      this.questionImage.style.backgroundImage = `url(${question.image})`;
      this.questionImage.style.display = 'block';
    } else {
      this.questionImage.style.display = 'none';
    }

    question.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => this.checkAnswer(idx, btn));
      this.optionsContainer.appendChild(btn);
    });

    this.updateProgress();
    this.questionStartTime = Date.now();
    this.startTimer();
    this.actionBtn.style.display = 'none';
  }

  startTimer() {
    clearInterval(this.timer);
    this.timeLeft = 15;
    this.updateTimerDisplay();
    this.timer = setInterval(() => {
      this.timeLeft--;
      this.updateTimerDisplay();
      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        this.handleTimeOut();
      }
    }, 1000);
  }

  updateTimerDisplay() {
    this.timerEl.textContent = `${this.timeLeft}s`;
    this.timerEl.style.background = this.timeLeft <= 5 ? 'var(--danger)' : 'var(--primary)';
  }

  handleTimeOut() {
    this.showNotification('Tempo esgotado!', 'var(--danger)');
    try { this.wrongSound.play(); } catch {}
    const question = this.selectedQuestions[this.currentQuestion];
    const correctIndex = question.answer;
    const options = this.optionsContainer.querySelectorAll('.option-btn');
    if (options[correctIndex]) options[correctIndex].classList.add('correct', 'flash-correct');
    options.forEach(btn => btn.disabled = true);
    
    // Atualizar estatísticas da categoria (para tempo esgotado)
    this.categoryStats[question.category].total += 1;
    
    if (question.explanation) {
      this.explanationEl.textContent = `Explicação: ${question.explanation}`;
      this.explanationEl.classList.add('show');
    }
    this.actionBtn.textContent = 'Próxima';
    this.actionBtn.style.display = 'block';

    this.comboCount = 0;
    this.comboMultiplier = 1;
    this.hideCombo();
    this.consecutiveCorrect = 0;
  }

  checkAnswer(selectedIndex, button) {
    clearInterval(this.timer);
    const question = this.selectedQuestions[this.currentQuestion];
    const correctIndex = question.answer;
    const options = this.optionsContainer.querySelectorAll('.option-btn');
    options.forEach(btn => btn.disabled = true);
    const explanationText = question.explanation ? `Explicação: ${question.explanation}` : '';
    const elapsed = this.questionStartTime ? (Date.now() - this.questionStartTime) / 1000 : null;

    // Atualizar estatísticas da categoria
    this.categoryStats[question.category].total += 1;

    if (selectedIndex === correctIndex) {
      button.classList.add('correct', 'flash-correct');
      try { this.correctSound.play(); } catch {}

      this.comboCount++;
      if (this.comboCount === 3) { this.comboMultiplier = 2; this.showCombo("🔥 Combo x2!", "x2"); }
      if (this.comboCount === 5) { this.comboMultiplier = 3; this.showCombo("⚡ Combo x3!", "x3"); }
      this.maxCombo = Math.max(this.maxCombo, this.comboCount);
      this.correctCount++;
      this.consecutiveCorrect++;
      if (elapsed !== null && elapsed < 3) { this.quickAnswers = (this.quickAnswers || 0) + 1; }

      this.score += this.comboMultiplier;
      this.showNotification(`Resposta correta! +${this.comboMultiplier} ponto${this.comboMultiplier > 1 ? 's' : ''}`, 'var(--success)');
      
      // Atualizar acertos da categoria
      this.categoryStats[question.category].correct += 1;
    } else {
      button.classList.add('incorrect', 'shake');
      if (options[correctIndex]) options[correctIndex].classList.add('correct', 'flash-correct');
      try { this.wrongSound.play(); } catch {}
      this.showNotification(`Resposta incorreta!`, 'var(--danger)');

      this.comboCount = 0;
      this.comboMultiplier = 1;
      this.hideCombo();
      this.consecutiveCorrect = 0;
    }

    if (explanationText) {
      this.explanationEl.textContent = explanationText;
      this.explanationEl.classList.add('show');
    }

    this.updateScore();
    this.actionBtn.textContent = 'Próxima';
    this.actionBtn.style.display = 'block';
  }

  updateScore() { this.scoreDisplay.textContent = this.score; }

  updateProgress() {
    const progress = (this.currentQuestion / (this.selectedQuestions.length || 1)) * 100;
    this.progressBar.style.width = `${progress}%`;
    this.currentQuestionEl.textContent = Math.min(this.currentQuestion + 1, this.selectedQuestions.length);
    this.totalQuestionsEl.textContent = this.selectedQuestions.length;
  }

  handleAction() {
    this.currentQuestion++;
    this.timeLeft = 20;
    this.showQuestion();
  }

showResults() {
  try {
    clearInterval(this.timer);
    if (this.quizApp) this.quizApp.style.display = 'none';
    if (this.resultScreen) this.resultScreen.style.display = 'grid';

    // proteger casos em que essas refs não existam
    if (this.finalScoreEl) this.finalScoreEl.textContent = `${this.score} pontos`;

    const totalQuestions = (this.selectedQuestions && this.selectedQuestions.length) ? this.selectedQuestions.length : 0;
    const minimumToWin = 11;
    const hasWon = (typeof this.score === 'number') ? (this.score >= minimumToWin) : false;

    if (this.resultScreen) this.resultScreen.classList.remove('neon-green', 'neon-red');

    if (hasWon) {
      const percentage = totalQuestions > 0 ? (this.score / totalQuestions) * 100 : 0;
      if (this.resultMessageEl) {
        this.resultMessageEl.textContent =
          percentage === 100
            ? '🎉 PERFEITO! Pontuação máxima! 🎉'
            : percentage >= 80
            ? '♛ Excelente! Você é um verdadeiro expert!'
            : '✅ Parabéns! Você venceu o desafio!';
      }
      if (this.resultScreen) this.resultScreen.classList.add('neon-green');
      if (this.finalScoreEl) this.finalScoreEl.style.color = 'var(--success)';
      try { if (this.levelUpSound) this.levelUpSound.play(); } catch (e) {}
    } else {
      if (this.resultMessageEl) this.resultMessageEl.textContent = '☠︎ Você não atingiu a pontuação mínima. Tente novamente!';
      if (this.resultScreen) this.resultScreen.classList.add('neon-red');
      if (this.finalScoreEl) this.finalScoreEl.style.color = 'var(--danger)';
    }

    // salvar e recarregar ranking SEMPRE
    try { this.saveScore(); } catch (e) { console.error('Erro em saveScore():', e); }
    try { this.loadRanking(); } catch (e) { console.error('Erro em loadRanking():', e); }

    // Resetar estatísticas (proteção se as props não existirem)
    this.quickAnswers = 0;
    this.maxCombo = 0;
    this.correctCount = 0;
    this.consecutiveCorrect = 0;
    this.totalGameTime = Date.now() - (this.totalGameStart || Date.now());
    this.questionStartTime = 0;
  } catch (err) {
    console.error('Erro em showResults():', err);
    // garantir que a tela de resultado apareça mesmo com erro
    try { if (this.resultScreen) this.resultScreen.style.display = 'grid'; } catch(e){}
  }


 }
restartQuiz() {
  // REMOVER classes de cor ao reiniciar
  this.resultScreen.classList.remove('neon-green', 'neon-red');
  this.resultScreen.style.display = 'none';
  this.quizApp.style.display = 'block';
  this.selectRandomQuestions();
  this.resetGame();
  this.totalGameStart = Date.now();
}

newQuiz() {
  // REMOVER classes de cor ao iniciar novo quiz
  this.resultScreen.classList.remove('neon-green', 'neon-red');
  this.resultScreen.style.display = 'none';
  this.startScreen.style.display = 'block';
}

  showNotification(message, color) {
    this.notification.textContent = message;
    this.notification.style.background = color;
    this.notification.classList.add('show');
    setTimeout(() => { this.notification.classList.remove('show'); }, 3000);
  }

  saveScore() {
    const scores = JSON.parse(localStorage.getItem('quizRanking')) || [];
    
    // Calcular percentuais por categoria
    const categoryPercentages = {};
    for (const category in this.categoryStats) {
      const stats = this.categoryStats[category];
      categoryPercentages[category] = stats.total > 0 
        ? Math.round((stats.correct / stats.total) * 100) 
        : 0;
    }
    
   scores.push({
  name: this.playerName || "Jogador",
  grade: this.playerGrade || "Não informada",
  avatar: this.selectedAvatar || "monkey.png", // 🧩 adiciona o avatar escolhido

  score: this.score,
  categories: categoryPercentages,
  date: new Date().toLocaleDateString('pt-BR'),
  totalTime: this.totalGameTime,
  comboMax: this.maxCombo,
  speedAnswers: this.quickAnswers,
  totalQuestions: (this.selectedQuestions ? this.selectedQuestions.length : 0),
  perfectRound: (this.score === (this.selectedQuestions ? this.selectedQuestions.length : 0))
});

    scores.sort((a, b) => b.score - a.score);
    const topScores = scores.slice(0, 100);
    localStorage.setItem('quizRanking', JSON.stringify(topScores));
    
  }

  loadRanking() {
    const scores = JSON.parse(localStorage.getItem('quizRanking')) || [];
    const listEl = document.getElementById('ranking-list');
    if (!listEl) return;
    
    if (scores.length === 0) { 
      listEl.innerHTML = "<p>Nenhum registro ainda</p>"; 
      return; 
    }
    
    let html = "<ul>";
    scores.forEach((s, index) => {
  const avatarFile = s.avatar || "Avatar Negro.png"; // usa o avatar salvo ou um padrão
  html += `
    <li class="ranking-item" style="animation-delay: ${index * 0.1}s" data-player='${JSON.stringify(s)}'>
      <img src="assets/avatars/${avatarFile}" alt="avatar" class="ranking-avatar">
      <div class="ranking-info">
        <span class="player-name">${s.name}</span>
        <span class="player-grade">${s.grade || ""}</span>
      </div>
      <span class="ranking-score">${s.score} pts</span>
    </li>`;
});

  }

 // === NOVO MODAL DE ESTATÍSTICAS DO JOGADOR ===

showPlayerStats(playerData) {
  // Remove qualquer modal anterior
  const existing = document.querySelector(".stats-modal");
  if (existing) existing.remove();

  // Cria o modal principal
  const modal = document.createElement("div");
  modal.className = "stats-modal";
  modal.innerHTML = `
    <div class="stats-content">
      <h2>📊 Estatísticas do Jogador</h2>
      <div class="stats-header">
        <div class="stats-avatar">
          <img src="assets/avatars/${playerData.avatar || 'Avatar Branco.png'}" alt="Avatar do jogador">
        </div>
        <div class="stats-info">
          <p><strong>Nome:</strong> ${playerData.name || 'Desconhecido'}</p>
          <p><strong>Série:</strong> ${playerData.grade || 'Não informada'}</p>
          <p><strong>Data:</strong> ${playerData.date || 'Não registrada'}</p>
        </div>
      </div>

      <div class="stats-body">
        <div class="stats-score">
          <h3>Pontuação Total</h3>
          <div class="score-number">${playerData.score || 0}</div>
        </div>

        <div class="stats-categories">
          <h3>Desempenho por Matéria</h3>
          ${this.renderCategoryStats(playerData.categories || {})}
        </div>

        <div class="stats-achievements">
          <h3>🏅 Conquistas</h3>
          <div class="achievements-list">
            ${this.renderAchievements(playerData)}
          </div>
        </div>
      </div>

      <button class="close-stats-btn">Fechar</button>
    </div>
  `;

  document.body.appendChild(modal);

  // Fecha o modal
  modal.querySelector(".close-stats-btn").addEventListener("click", () => {
    modal.remove();
  });
}

// Renderiza categorias de desempenho
renderCategoryStats(categories) {
  const entries = Object.entries(categories);
  if (entries.length === 0) return "<p>Nenhum dado disponível ainda.</p>";

  return entries
    .map(
      ([cat, score]) => `
        <div class="category-stat">
          <span class="category-name">${cat}</span>
          <div class="category-bar">
            <div class="bar-fill" style="width: ${score}%"></div>
          </div>
          <span class="category-value">${score}%</span>
        </div>
      `
    )
    .join("");
}


  

  renderAchievements(playerData) {
    const list = [];
    const cats = playerData.categories || {};
    const totalQuestions = playerData.totalQuestions || 0;
    const allCorrect = playerData.perfectRound || false;

    if (playerData.comboMax && totalQuestions && playerData.comboMax >= totalQuestions) {
      list.push({emoji:'🛡️', title:'Inquebrável', desc:'Manteve o combo ativo até o final da partida.'});
    }
    if (playerData.speedAnswers && playerData.speedAnswers >= 5) {
      list.push({emoji:'⚡', title:'Velocista', desc:'Respondeu 5 questões em menos de 3 segundos cada.'});
    }
    if (allCorrect) {
      list.push({emoji:'🧠', title:'Einstein', desc:'Acertou todas as perguntas de uma rodada.'});
    }
    if (cats['História'] === 100) {
      list.push({emoji:'📜', title:'Historiador Nato', desc:'100% em História.'});
    }
    if (cats['Matemática'] === 100) {
      list.push({emoji:'🔢', title:'Eduardo King Matemática', desc:'100% em Matemática.'});
    }
    if (cats['Português'] === 100) {
      list.push({emoji:'📚', title:'Linguista', desc:'100% em Português.'});
    }
    if (cats['Técnicas'] === 100) {
      list.push({emoji:'💻', title:'Tech Master', desc:'100% em Técnicas.'});
    }
    if (cats['Conhecimentos Gerais'] === 100) {
      list.push({emoji:'🌍', title:'Enciclopédia Viva', desc:'100% em Conhecimentos Gerais.'});
    }
    const count100 = Object.values(cats).filter(v => v === 100).length;
    if (count100 >= 3) {
      list.push({emoji:'🎯', title:'Gênio', desc:'100% em 3 matérias diferentes.'});
    }
    if (playerData.totalTime && playerData.totalTime < 120) {
      list.push({emoji:'🏁', title:'SpeedRunner', desc:'Terminou o jogo em menos de 2 minutos.'});
    }

    if (!list.length) return '<p>Nenhuma conquista obtida.</p>';
    return list.map(a => `<span class="achievement" title="${a.title} – ${a.desc}">${a.emoji}</span>`).join('');
  }

  renderCategoryStats(categories) {
    let html = '<div class="category-stats">';
    
    for (const category in categories) {
      const percentage = categories[category];
      html += `
        <div class="category-stat">
          <div class="category-name">${category}:</div>
          <div class="category-bar">
            <div class="category-progress" style="width: ${percentage}%"></div>
          </div>
          <div class="category-percentage">${percentage}%</div>
        </div>
      `;
    }
    
    html += '</div>';
    return html;
  }

  renderAchievements(playerData) {
    const achievements = [];

    if (playerData.comboMax && playerData.comboMax >= (playerData.totalQuestions || 0)) achievements.push({emoji: "🛡️", title: "Inquebrável", desc: "Manteve o combo ativo até o final da partida"});
    if (playerData.speedAnswers && playerData.speedAnswers >= 5) achievements.push({emoji: "⚡", title: "Velocista", desc: "Respondeu 5 questões em menos de 3 segundos cada"});
    if (Object.values(playerData.categories || {}).every(v => v === 100)) achievements.push({emoji: "🧠", title: "Einstein", desc: "Acertou todas as perguntas de uma rodada"});
    if ((playerData.categories || {})["História"] === 100) achievements.push({emoji: "📜", title: "Historiador Nato", desc: "100% em História"});
    if ((playerData.categories || {})["Matemática"] === 100) achievements.push({emoji: "🔢", title: "Eduardo The King Matemática", desc: "100% em Matemática"});
    if ((playerData.categories || {})["Português"] === 100) achievements.push({emoji: "📚", title: "Linguista", desc: "100% em Português"});
    if ((playerData.categories || {})["Técnicas"] === 100) achievements.push({emoji: "💻", title: "Tech Master", desc: "100% em Técnicas"});
    if ((playerData.categories || {})["Conhecimentos Gerais"] === 100) achievements.push({emoji: "🌍", title: "Enciclopédia Viva", desc: "100% em Conhecimentos Gerais"});
    const full100 = Object.values(playerData.categories || {}).filter(v => v === 100).length;
    if (full100 >= 3) achievements.push({emoji: "🎯", title: "Gênio", desc: "100% em 3 matérias diferentes"});
    if (full100 >= 5) achievements.push({emoji: "🏆", title: "Primata Master", desc: "100% em tudo."});
    if (playerData.totalTime && playerData.totalTime < 120) achievements.push({emoji: "🏁", title: "SpeedRunner", desc: "Terminou o jogo em menos de 2 minutos"});

    if (achievements.length === 0) return `<p>Nenhuma conquista obtida.</p>`;

    return achievements.map(a => `<span class="achievement" title="${a.title} – ${a.desc}">${a.emoji}</span>`).join("");
  }


  clearRanking() {
    if (confirm("Tem certeza que deseja limpar o ranking?")) {
      localStorage.removeItem('quizRanking');
      this.quickAnswers = 0;
    this.maxCombo = 0;
    this.correctCount = 0;
    this.consecutiveCorrect = 0;
    this.totalGameStart = 0;
    this.totalGameTime = 0;
    this.questionStartTime = 0;
    }
  }

  showCombo(text, type) {
    this.comboText.textContent = text;
    this.comboIcon.className = "combo-icon " + type;
    this.comboIcon.style.display = "flex";
    setTimeout(() => { this.hideCombo(); }, 2000);
  }
  
  hideCombo() {
    this.comboIcon.style.animation = "popOut 0.3s ease forwards";
    setTimeout(() => {
      this.comboIcon.style.display = "none";
      this.comboIcon.style.animation = "";
    }, 300);
  }
}


document.addEventListener('DOMContentLoaded', () => new QuizGame());

/* ====== script (4).js — Versão integrada com Avatares, Ranking e Perfil ======
   - Mantém suas coleções de perguntas se já estiverem definidas no arquivo antigo.
   - Salva ranking em localStorage 'quizRanking'.
   - Salva jogador atual em localStorage 'quiz:currentPlayer'.
   - Pasta de avatares: assets/avatars/
   - Avatares confirmados: "Avatar Branca.png", "Avatar Branco.png", "Avatar Negro.png", "Avatar Trança.png"
   - Clique no nome no ranking abre o perfil/estatísticas.
========================================================================== */

(function () {
  // ---------- Config ----------
  const AVATAR_FOLDER = "assets/avatars/";
  const AVATARS = [
    "Avatar Branca.png",
    "Avatar Branco.png",
    "Avatar Negro.png",
    "Avatar Trança.png"
  ];
  const RANKING_KEY = "quizRanking";
  const CURRENT_PLAYER_KEY = "quiz:currentPlayer";
  const PENDING_AVATAR_KEY = "quiz:pendingAvatar";

  // ---------- Estado do Jogo ----------
  let state = {
    player: { name: "", grade: "", avatar: "" },
    questionsPool: [], // unificado de todas as categorias
    questions: [],
    currentQuestionIndex: 0,
    totalQuestions: 0,
    score: 0,
    timer: null,
    timeLeft: 15
  };

  // ---------- Util ----------
  function q(sel, root = document) { return root.querySelector(sel); }
  function qa(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }
  function escapeHtml(str) {
    if (!str) return "";
    return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function encodeFileName(fn) {
    // mantém espaços e caracteres especiais seguros para src
    return encodeURIComponent(fn).replace(/%2F/g, "/");
  }

  // ---------- Carregar perguntas existentes (se já definidas em outro script) ----------
  function collectExistingQuestions() {
    const pools = [];
    // tenta detectar arrays globais com nomes comuns que vi no seu script
    const candidates = [
      "techQuestions", "mathQuestions", "historyQuestions",
      "portugueseQuestions", "generalQuestions", "questions"
    ];
    candidates.forEach(name => {
      if (window[name] && Array.isArray(window[name])) {
        pools.push(...window[name]);
      }
    });
    // se não encontrou nada, usa um fallback mínimo para teste
    if (!pools.length) {
      
    }
    return pools;
  }

  // ---------- Render UI Avatares na tela inicial (caso faltem) ----------
  function ensureAvatarOptionsInDOM() {
    const avatarContainer = q(".avatar-options");
    if (!avatarContainer) return;
    // if there are existing .avatar-option elements, keep them; ensure all avatars present
    const existing = qa(".avatar-option", avatarContainer).map(img => img.getAttribute("data-avatar"));
    AVATARS.forEach(file => {
      if (!existing.includes(file)) {
        // create img element
        const img = document.createElement("img");
        img.className = "avatar-option";
        img.setAttribute("data-avatar", file);
        img.alt = file.replace(/\.[^.]+$/, "");
        img.src = AVATAR_FOLDER + encodeFileName(file);
        avatarContainer.appendChild(img);
      } else {
        // ensure src is correct for existing ones
        const el = avatarContainer.querySelector(`.avatar-option[data-avatar="${CSS.escape(file)}"]`);
        if (el && (!el.getAttribute("src") || !el.getAttribute("src").includes(file))) {
          el.src = AVATAR_FOLDER + encodeFileName(file);
        }
      }
    });
  }

  // ---------- Avatar selection visual + storage ----------
  function initAvatarSelection() {
    const avatarContainer = q(".avatar-options");
    if (!avatarContainer) return;

    // make all imgs focusable and clickable
    function onSelectAvatarEl(el) {
      const filename = el.getAttribute("data-avatar");
      qa(".avatar-option", avatarContainer).forEach(a => a.classList.remove("selected"));
      el.classList.add("selected");
      // save pending avatar
      localStorage.setItem(PENDING_AVATAR_KEY, filename);
    }

    // add event listeners (use delegation for any dynamically added)
    avatarContainer.addEventListener("click", (ev) => {
      const img = ev.target.closest(".avatar-option");
      if (!img) return;
      onSelectAvatarEl(img);
    });

    // keyboard accessibility
    avatarContainer.addEventListener("keydown", (ev) => {
      const img = ev.target.closest(".avatar-option");
      if (!img) return;
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        onSelectAvatarEl(img);
      }
    });

    // set tabindex and ensure images have correct src
    qa(".avatar-option", avatarContainer).forEach(img => {
      img.tabIndex = 0;
      const fn = img.getAttribute("data-avatar");
      if (fn && (!img.src || !img.src.includes(fn))) {
        img.src = AVATAR_FOLDER + encodeFileName(fn);
      }
    });

    // if there is a pending avatar in localStorage, mark it
    const pending = localStorage.getItem(PENDING_AVATAR_KEY);
    if (pending) {
      const node = avatarContainer.querySelector(`.avatar-option[data-avatar="${CSS.escape(pending)}"]`);
      if (node) node.classList.add("selected");
    }
  }

  // ---------- Header: show avatar next to logo/name ----------
  function renderPlayerAvatarInHeader(playerObj) {
    const header = q("header");
    if (!header) return;

    // create container .player-header if not exists
    let wrapper = header.querySelector(".player-header");
    if (!wrapper) {
      wrapper = document.createElement("div");
      wrapper.className = "player-header";
      wrapper.style.display = "flex";
      wrapper.style.alignItems = "center";
      wrapper.style.gap = "8px";
      wrapper.style.position = "absolute";
      wrapper.style.left = "18px";
      wrapper.style.top = "16px";
      header.prepend(wrapper);
    }

    // create img and name if missing
    let img = wrapper.querySelector("#player-avatar-top");
    let nameSpan = wrapper.querySelector("#player-name-header");
    if (!img) {
      img = document.createElement("img");
      img.id = "player-avatar-top";
      img.width = 44; img.height = 44;
      img.style.borderRadius = "50%";
      img.style.objectFit = "cover";
      img.style.border = "2px solid #04c6a6";
      wrapper.appendChild(img);
    }
    if (!nameSpan) {
      nameSpan = document.createElement("span");
      nameSpan.id = "player-name-header";
      nameSpan.style.color = "white";
      nameSpan.style.fontWeight = "700";
      nameSpan.style.fontSize = "0.95rem";
      wrapper.appendChild(nameSpan);
    }

    if (playerObj && playerObj.avatar) {
      img.src = AVATAR_FOLDER + encodeFileName(playerObj.avatar);
      img.alt = playerObj.name || "Jogador";
    } else {
      img.removeAttribute("src");
    }
    nameSpan.textContent = playerObj && playerObj.name ? playerObj.name : "";
  }

  // ---------- Ranking render e persistência ----------
  function loadRanking() {
    try {
      const raw = localStorage.getItem(RANKING_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("Erro ao ler ranking:", e);
      return [];
    }
  }

  function saveRanking(list) {
    localStorage.setItem(RANKING_KEY, JSON.stringify(list));
  }

  function pushToRanking(playerObj, score) {
    const ranking = loadRanking();
    const newEntry = {
      id: Date.now(),
      name: playerObj.name || "Jogador",
      grade: playerObj.grade || "",
      avatar: playerObj.avatar || "",
      score: typeof score === "number" ? score : 0,
      date: new Date().toISOString()
    };
    ranking.push(newEntry);
    // ordenar por score desc
    ranking.sort((a, b) => b.score - a.score);
    saveRanking(ranking);
    renderRanking();
  }

  function clearRanking() {
    localStorage.removeItem(RANKING_KEY);
    renderRanking();
  }

  function renderRanking() {
    const container = q("#ranking-list");
    if (!container) return;

    const ranking = loadRanking();
    if (!ranking.length) {
      container.innerHTML = "<p>Nenhum registro ainda</p>";
      return;
    }

    const ul = document.createElement("ul");
    ul.style.listStyle = "none";
    ul.style.padding = "0";
    ul.style.margin = "0";

    ranking.forEach((p, idx) => {
      const li = document.createElement("li");
      li.style.display = "flex";
      li.style.alignItems = "center";
      li.style.justifyContent = "space-between";
      li.style.padding = "10px 12px";
      li.style.margin = "8px 0";
      li.style.borderRadius = "8px";
      li.style.background = "rgba(16,80,70,0.25)";
      li.style.position = "relative";

      // left side: avatar + name/grade
      const left = document.createElement("div");
      left.style.display = "flex";
      left.style.alignItems = "center";
      left.style.gap = "10px";

      const img = document.createElement("img");
      img.className = "ranking-avatar";
      img.style.width = "36px";
      img.style.height = "36px";
      img.style.borderRadius = "50%";
      img.style.objectFit = "cover";
      img.style.border = "2px solid #04c6a6";
      img.alt = p.name || "avatar";
      img.src = p.avatar ? AVATAR_FOLDER + encodeFileName(p.avatar) : "";

      const textWrap = document.createElement("div");
      textWrap.style.lineHeight = "1";
      const nameEl = document.createElement("strong");
      nameEl.innerHTML = escapeHtml(p.name);
      nameEl.style.cursor = "pointer";
      nameEl.dataset.playerId = p.id; // para identificar ao clicar
      nameEl.title = "Clique para ver estatísticas";
      const gradeEl = document.createElement("div");
      gradeEl.style.fontSize = ".82rem";
      gradeEl.style.opacity = "0.9";
      gradeEl.textContent = p.grade || "";

      textWrap.appendChild(nameEl);
      textWrap.appendChild(gradeEl);
      left.appendChild(img);
      left.appendChild(textWrap);

      // right side: score
      const right = document.createElement("div");
      right.style.fontWeight = "700";
      right.style.minWidth = "36px";
      right.style.textAlign = "right";
      right.textContent = p.score ?? "";

      li.appendChild(left);
      li.appendChild(right);

      ul.appendChild(li);
    });

    container.innerHTML = "";
    container.appendChild(ul);

    // adicionar listener para abrir perfil ao clicar no nome
    container.querySelectorAll("strong[data-player-id]").forEach(el => {
      el.addEventListener("click", (ev) => {
        const id = Number(ev.currentTarget.dataset.playerId);
        openProfileModal(id);
      });
    });
  }

  // ---------- Perfil / Estatísticas (modal) ----------
  function openProfileModal(playerId) {
    const ranking = loadRanking();
    const p = ranking.find(item => Number(item.id) === Number(playerId));
    if (!p) return;

    // cria modal simples (ou reutiliza result-screen se preferir)
    let modal = q("#player-profile-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "player-profile-modal";
      modal.style.position = "fixed";
      modal.style.inset = "0";
      modal.style.display = "grid";
      modal.style.placeItems = "center";
      modal.style.background = "rgba(0,0,0,0.6)";
      modal.style.zIndex = 3000;

      const box = document.createElement("div");
      box.style.width = "min(560px, 92%)";
      box.style.background = "var(--card-bg, #fff)";
      box.style.borderRadius = "12px";
      box.style.padding = "22px";
      box.style.textAlign = "center";
      box.style.position = "relative";

      // close button
      const close = document.createElement("button");
      close.textContent = "✕";
      close.style.position = "absolute";
      close.style.right = "12px";
      close.style.top = "12px";
      close.style.background = "transparent";
      close.style.border = "none";
      close.style.fontSize = "1.1rem";
      close.style.cursor = "pointer";
      close.addEventListener("click", () => modal.remove());

      const avatar = document.createElement("img");
      avatar.style.width = "110px";
      avatar.style.height = "110px";
      avatar.style.borderRadius = "50%";
      avatar.style.objectFit = "cover";
      avatar.style.border = "3px solid #04c6a6";
      avatar.style.margin = "6px auto 12px auto";
      avatar.id = "profile-avatar-img";

      const nameEl = document.createElement("h3");
      nameEl.id = "profile-name";
      nameEl.style.marginBottom = "6px";

      const gradeEl = document.createElement("p");
      gradeEl.id = "profile-grade";
      gradeEl.style.opacity = "0.9";
      gradeEl.style.marginBottom = "14px";

      const scoreEl = document.createElement("p");
      scoreEl.id = "profile-score";
      scoreEl.style.fontWeight = "700";
      scoreEl.style.fontSize = "1.4rem";

      const historyTitle = document.createElement("h4");
      historyTitle.textContent = "Histórico (últimas 10 partidas)";
      historyTitle.style.marginTop = "18px";
      historyTitle.style.fontSize = "1rem";

      const histList = document.createElement("div");
      histList.id = "profile-history";
      histList.style.maxHeight = "220px";
      histList.style.overflow = "auto";
      histList.style.marginTop = "8px";
      histList.style.textAlign = "left";

      box.appendChild(close);
      box.appendChild(avatar);
      box.appendChild(nameEl);
      box.appendChild(gradeEl);
      box.appendChild(scoreEl);
      box.appendChild(historyTitle);
      box.appendChild(histList);
      modal.appendChild(box);
      document.body.appendChild(modal);
    }

    // preencher dados
    const avatarImg = q("#profile-avatar-img");
    avatarImg.src = p.avatar ? (AVATAR_FOLDER + encodeFileName(p.avatar)) : "";
    avatarImg.alt = p.name;
    q("#profile-name").textContent = p.name;
    q("#profile-grade").textContent = p.grade || "";
    q("#profile-score").textContent = `Pontuação: ${p.score}`;

    // histórico: pegar do ranking outros registros com mesmo nome (ou grade) ordenados por date desc
    const rankingAll = loadRanking();
    const samePlayerHistory = rankingAll
      .filter(r => r.name === p.name)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 10);

    const histContainer = q("#profile-history");
    histContainer.innerHTML = "";
    samePlayerHistory.forEach(entry => {
      const row = document.createElement("div");
      row.style.display = "flex";
      row.style.justifyContent = "space-between";
      row.style.padding = "6px 10px";
      row.style.borderBottom = "1px dashed rgba(0,0,0,0.06)";
      row.innerHTML = `<span style="font-size:.95rem">${new Date(entry.date).toLocaleString()}</span><strong>${entry.score}</strong>`;
      histContainer.appendChild(row);
    });
  }

  // ---------- Game flow (integração leve) ----------
  function startGameFromUI() {
    const name = (q("#player-name") && q("#player-name").value.trim()) || "";
    const grade = (q("#player-grade") && q("#player-grade").value.trim()) || "";
    let avatar = localStorage.getItem(PENDING_AVATAR_KEY) || "";

    // se avatar não definido, tenta encontrar .avatar-option.selected
    const sel = q(".avatar-option.selected");
    if (!avatar && sel) avatar = sel.getAttribute("data-avatar");
    // fallback para primeiro avatar conhecido
    if (!avatar) avatar = AVATARS[0];

    if (!name || !grade) {
      alert("Por favor preencha nome e série antes de iniciar.");
      return false;
    }

    state.player = { name, grade, avatar };
    // salva jogador atual
    localStorage.setItem(CURRENT_PLAYER_KEY, JSON.stringify(state.player));
    // atualiza header
    renderPlayerAvatarInHeader(state.player);

    // preparar perguntas: se coletadas anteriormente em coleta global, usar
    state.questionsPool = collectExistingQuestions();
    // shuffle e limitar (por exemplo usar todas ou um número)
    const shuffled = state.questionsPool.sort(() => Math.random() - 0.5);
    const limit = Math.min(10, shuffled.length); // ajustar conforme preferir
    state.questions = shuffled.slice(0, limit);
    state.totalQuestions = state.questions.length;
    state.currentQuestionIndex = 0;
    state.score = 0;

    // mostra tela do jogo (integra com seu HTML)
    if (q("#start-screen")) q("#start-screen").style.display = "none";
    if (q("#quiz-app")) q("#quiz-app").style.display = "block";

    // render primeira pergunta
    renderCurrentQuestion();
    updateProgressUI();
    return true;
  }

  function renderCurrentQuestion() {
    const qData = state.questions[state.currentQuestionIndex];
    if (!qData) return;
    const qText = q("#question-text");
    const optionsContainer = q("#options-container");
    if (!qText || !optionsContainer) return;

    qText.textContent = qData.question || "Pergunta";
    // imagem de pergunta se tiver
    if (qData.image) {
      const qImg = q("#question-image");
      if (qImg) {
        qImg.style.display = "block";
        qImg.style.backgroundImage = `url(${qData.image})`;
      }
    } else {
      const qImg = q("#question-image");
      if (qImg) qImg.style.display = "none";
    }

    // montar opções
    optionsContainer.innerHTML = "";
    (qData.options || []).forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.type = "button";
      btn.addEventListener("click", () => handleAnswer(i));
      optionsContainer.appendChild(btn);
    });
  }

  function handleAnswer(selectedIndex) {
    const qData = state.questions[state.currentQuestionIndex];
    const correct = qData.answer;
    // marcar botões
    const buttons = qa(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === correct) btn.classList.add("correct");
      if (idx === selectedIndex && idx !== correct) btn.classList.add("incorrect");
    });
    if (selectedIndex === correct) state.score++;
    // vai para próxima depois de 800ms
    setTimeout(() => {
      state.currentQuestionIndex++;
      if (state.currentQuestionIndex >= state.totalQuestions) {
        finishGame();
      } else {
        renderCurrentQuestion();
        updateProgressUI();
      }
    }, 700);
  }

  function updateProgressUI() {
    const cur = q("#current-question");
    const total = q("#total-questions");
    if (cur) cur.textContent = state.currentQuestionIndex + 1;
    if (total) total.textContent = state.totalQuestions;
    const bar = q(".progress-bar");
    if (bar) {
      const pct = ((state.currentQuestionIndex + 1) / Math.max(1, state.totalQuestions)) * 100;
      bar.style.width = `${pct}%`;
    }
  }

  function finishGame() {
    // esconde quiz, mostra resultado
    if (q("#quiz-app")) q("#quiz-app").style.display = "none";
    if (q("#result-screen")) q("#result-screen").style.display = "grid";

    // preencher resultado
    if (q("#final-score")) q("#final-score").textContent = `${state.score}/${state.totalQuestions}`;
    if (q("#result-message")) q("#result-message").textContent = `Parabéns, ${state.player.name}!`;

    // colocar avatar no topo da tela de resultado
    let avatarDisplay = q("#result-avatar");
    const resultContainer = q(".result-container");
    if (!resultContainer) return;
    if (!avatarDisplay) {
      avatarDisplay = document.createElement("img");
      avatarDisplay.id = "result-avatar";
      avatarDisplay.className = "result-avatar";
      avatarDisplay.style.width = "90px";
      avatarDisplay.style.height = "90px";
      avatarDisplay.style.borderRadius = "50%";
      avatarDisplay.style.display = "block";
      avatarDisplay.style.margin = "0 auto 12px";
      resultContainer.prepend(avatarDisplay);
    }
    avatarDisplay.src = state.player.avatar ? AVATAR_FOLDER + encodeFileName(state.player.avatar) : "";

    // salvar no ranking
    pushToRanking(state.player, state.score);

    // garantir que ranking UI atualize
    renderRanking();
  }

  // ---------- Inicialização dos botões principais ----------
  function initMainButtons() {
    const startBtn = q("#start-btn");
    if (startBtn) {
      startBtn.addEventListener("click", (ev) => {
        // o startGameFromUI valida nome/serie/avatar
        const ok = startGameFromUI();
        if (!ok) ev.preventDefault();
      });
    }
    const restartBtn = q("#restart-btn");
    if (restartBtn) restartBtn.addEventListener("click", () => {
      // volta pro start
      if (q("#result-screen")) q("#result-screen").style.display = "none";
      if (q("#start-screen")) q("#start-screen").style.display = "block";
      // limpezas
      state.questions = [];
    });
    const newQuizBtn = q("#new-quiz-btn");
    if (newQuizBtn) newQuizBtn.addEventListener("click", () => {
      // reabre a start
      if (q("#result-screen")) q("#result-screen").style.display = "none";
      if (q("#start-screen")) q("#start-screen").style.display = "block";
    });

    const clearBtn = q("#clear-ranking-btn");
    if (clearBtn) clearBtn.addEventListener("click", () => {
      if (confirm("Tem certeza que deseja limpar o ranking?")) {
        clearRanking();
      }
    });

    const toggleBtn = q("#toggle-ranking-btn");
    if (toggleBtn) toggleBtn.addEventListener("click", () => {
      document.querySelector(".ranking")?.classList.toggle("collapsed");
    });
  }

  // ---------- Quando carregar a página ----------
  document.addEventListener("DOMContentLoaded", () => {
    // garantir avatares no DOM
    ensureAvatarOptionsInDOM();
    initAvatarSelection();

    // se já existir jogador atual salvo, renderiza no header
    const savedPlayer = JSON.parse(localStorage.getItem(CURRENT_PLAYER_KEY) || "null");
    if (savedPlayer) {
      renderPlayerAvatarInHeader(savedPlayer);
    }

    // render ranking existente
    renderRanking();

    // hooks
    initMainButtons();

    // quando localStorage for atualizado em outra aba (pouco usado aqui), atualiza UI
    window.addEventListener("storage", (e) => {
      if (e.key === RANKING_KEY) renderRanking();
      if (e.key === CURRENT_PLAYER_KEY) {
        const p = JSON.parse(e.newValue || "null");
        if (p) renderPlayerAvatarInHeader(p);
      }
    });

    // injetar alguns estilos mínimos para avatar (se seu CSS já cobre, ok)
    injectMinimalAvatarStyles();
  });

  // ---------- Styles fallback (vai adicionar classes usadas) ----------
  function injectMinimalAvatarStyles() {
    if (q("#__avatar-style")) return;
    const s = document.createElement("style");
    s.id = "__avatar-style";
    s.textContent = `
      .avatar-option { width:72px; height:72px; border-radius:50%; border:3px solid transparent; cursor:pointer; object-fit:cover; margin:6px; transition:transform .18s, box-shadow .18s; }
      .avatar-option.selected { border-color: #04c6a6; box-shadow: 0 0 12px rgba(4,198,166,0.34); transform:translateY(-4px); }
      .ranking-avatar { width:36px; height:36px; border-radius:50%; object-fit:cover; }
      .result-avatar { width:90px; height:90px; border-radius:50%; object-fit:cover; }
      .player-header img { width:44px; height:44px; border-radius:50%; object-fit:cover; }
      .option-btn.correct { border-color: var(--success, #4cc9f0) !important; background-color: rgba(76,201,240,0.08) !important; }
      .option-btn.incorrect { border-color: var(--danger, #f72585) !important; background-color: rgba(247,37,133,0.06) !important; }
    `;
    document.head.appendChild(s);
  }

  // ---------- Fim do módulo ----------
  // ======== EXIBIÇÃO DE RESULTADOS COM DESEMPENHO POR MATÉRIA ======== //
QuizGame.prototype.showResults = function() {
  const resultScreen = document.getElementById("result-screen");
  const finalScoreEl = document.getElementById("final-score");
  const resultMessage = document.getElementById("result-message");
  const categoryPerformance = document.getElementById("category-performance");

  // Se o elemento não existir (caso o HTML ainda não tenha sido atualizado), cria dinamicamente
  if (!categoryPerformance) {
    const container = document.createElement("div");
    container.id = "category-performance";
    container.className = "category-performance";
    document.querySelector(".result-container").insertBefore(
      container,
      document.getElementById("restart-btn")
    );
  }

  const totalQuestions = this.questions.length;
  const totalCorrect = this.score;
  finalScoreEl.textContent = `${totalCorrect}/${totalQuestions}`;

  // Mensagem geral de acordo com o desempenho
  const percentage = (totalCorrect / totalQuestions) * 100;
  if (percentage >= 80) {
    resultMessage.textContent = "Excelente! Você mandou muito bem!";
    document.getElementById("result-screen").classList.add("neon-green");
  } else if (percentage >= 50) {
    resultMessage.textContent = "Bom trabalho! Dá pra melhorar!";
    document.getElementById("result-screen").classList.add("neon-green");
  } else {
    resultMessage.textContent = "Continue praticando! Você consegue!";
    document.getElementById("result-screen").classList.add("neon-red");
  }

  // ======== CÁLCULO DE DESEMPENHO POR MATÉRIA ======== //
  const categoryStats = {};

  // Supondo que this.questions armazena todas as perguntas jogadas
  this.questions.forEach((q, i) => {
    const cat = q.category || "Outros";
    if (!categoryStats[cat]) categoryStats[cat] = { correct: 0, total: 0 };
    categoryStats[cat].total++;
    if (this.answers && this.answers[i] === q.answer) {
      categoryStats[cat].correct++;
    }
  });

  // Montagem do HTML com desempenho
  let html = `<h3>Desempenho por Matéria</h3>`;
  for (const [cat, data] of Object.entries(categoryStats)) {
    const percent = ((data.correct / data.total) * 100).toFixed(0);
    html += `<p><span>${cat}</span> <span>${percent}%</span></p>`;
  }

  document.getElementById("category-performance").innerHTML = html;

  // Exibir tela final
  resultScreen.style.display = "flex";
};

})();
