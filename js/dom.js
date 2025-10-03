

// pegar o elemento pelo id
const elmHtmlNomeBanda = document.getElementById('nomeBanda');
console.log(elmHtmlNomeBanda);


//retorna o primeiro elemento que ele encontrar com o parãmentro que é passado
const elmHtmlForm = document.querySelector('#formShow');
console.log(elmHtmlForm);

//pegar elementos pela class
const elmHtmlLabel = document.getElementsByClassName('form-label');
console.log(elmHtmlLabel);
console.log(elmHtmlLabel[3].textContent);


//retornar todos elementos do parâmetro, devemos usar o All
const elmHtmlInput = document.querySelectorAll('.form-control');
console.log(elmHtmlInput);


//pegar pela tag
const elmHtmlDiv = 
