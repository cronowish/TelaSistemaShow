
//Importação dos objetos
import { shows, capitais, estilos } from "./objetos.js";
console.log(shows);

//pegando o elemento html que receberá os cards
const gridCards = document.querySelector('#proximosShows');
console.log(gridCards);

//Vamos percorrer o array de objetos e para cada objeto encontrado o forEach, executará uma função que monta os cards no HTML
//template string (VIDA INTELIGENTE) - deve começar e terminar com CRASE `` 
//dentro das crases, você coloca qualquer coisa e o JS reconhece, inclusive código HTML
//Para chamarmos as propriedades do objeto, usamos a s  intaxe ${objeto.propriedade} == placeholder

shows.forEach(show => {
    gridCards.innerHTML += `
        <div class="col-md-6 col-lg-4 my-3">
            <div class="card">
                <img src="${show.banner}" class="card-img-top" alt="${show.banda}">
                <div class="card-body">
                    <h5 class="card-title my-3 text-center">${show.banda}</h5>
                    <div class="d-flex justify-content-between my-3">
                        <p>Data: ${show.data}</p>
                        <p>Local: ${show.local}</p>
                    </div>
                    <a href="#" class="btn btn-danger w-100">Comprar Ingressos</a>
                </div>
            </div>
        </div>    
    `
})

//fim da montagem dos cards


//motando as opções do Select

// Pegando o elemento HTML que receberá as capitais
const localShow = document.querySelector('#localShow');
//usar o forEach para percorrer o array de capitais e montar as options do select
capitais.forEach(capital => {
    localShow.innerHTML += `
        <option class="capital-show" value="${capital}">${capital}</option>
        `
});

const estiloMusical = document.querySelector('#estiloMusical');
estilos.forEach(estilo => {
    estiloMusical.innerHTML += `
    <option class="estilo-musical" value="${estilo}">${estilo}</option>
    `
});

//Montar as linhas da tabela com os dados do formulário

//Pegar o formulário para cancelar o evento padrão de envio. Esse evento ocorre quando o botão for pressionado, o evento de envio é chamado de submit. No JS, temos um listener que é capaz de detectar todos os eventos executados pelo usuário

document.querySelector('#formShow').addEventListener('submit', function (e) {
    //cancelar o evento padrão
    e.preventDefault();
    // alert('estou na função e agora cancelou o evento');

    // pegar o elemento da tabela que receberá a linha e as colunas com os dados
    const tbody = document.querySelector('tbody');

    // pegar os campos do formulário e armazenar em um array
    const campos = [
        document.querySelector('#nomeBanda'),
        document.querySelector('#dataShow'),
        document.querySelector('#localShow'),
        document.querySelector('#estiloMusical')
    ];

    //montar a tr que será inserida no tbody
    const tr = document.createElement('tr');
    //percorrer o array campos e para cada campo encontrado, executar uma função que monta a td
    campos.forEach(campo => {
        
        //criar a td
        const td = document.createElement('td');
       
        //vamos colocar no conteúdo de texto do elemento o valor do campo do formulário
        td.textContent = campo.value;

        //Arrumando a exibição da data
        if(campo.type === 'date'){
            const dataString = campo.value; 
            const data = new Date(dataString + "T12:00:00"); 
            td.textContent = data.toLocaleDateString('pt-BR');
        }

        //colocar a td dentro da tr
        tr.append(td);
       
    });

    //colocar a tr no tbody
    tbody.append(tr);

    //limpar o formulário
    this.reset();   

})