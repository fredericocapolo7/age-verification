

function verificar(){

    //delcarao das variaves 
   var data = new Date()
   var ano = data.getFullYear()
   var fano = document.getElementById('textano')
   var res = document.querySelector(`div#res`)
  
  

   //chamar as variaves declarada
        //verifica se a variavel fano esta vazia ou se o valor digitado e maior que o ano atual
   if ( fano.value.length == 0 || fano.value > ano) {
    window.alert ('[erro] tente novamente')
   }else{
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        res.innerHTML = `idade calculada: ${idade}`
        var genero = ''
        var img = document.createElement('img')// serve para criar um elemento html,
        img.setAttribute('id','foto')//serve para criar um id 

        if (fsex[0].checked) {
            genero = 'Masculine'
            if (idade >= 0 && idade <10){
                //crianca
                
                

                img.setAttribute('src','bebe_masculino-fotor-20260605135231.png')


            }else if (idade < 21){
                //jovem

                img.setAttribute('src','jovem_masculino-fotor-20260605135659.png')

            }else if (idade < 50) {

                //adulto
                img.setAttribute('src','adulto_masculino-fotor-20260605135057.png')

            }else {
                //idoso
                img.setAttribute('src','foto_idoso_masculino-fotor-20260605135355.png')
            }
            

        }else if (fsex[1].checked) {
            genero = 'a female'
            if (idade >= 0 && idade <10){
                //crianca
                img.setAttribute('src','bebe_femenino-fotor-20260605135146.png')

            }else if (idade < 21){
                //jovem
                img.setAttribute('src','jovem_femenino-fotor-20260605135612.png')

            }else if (idade < 50) {
                //Adulta
                img.setAttribute('src','adulta_femenino-fotor-2026060513492.png')

            }else {
                //idoso
                img.setAttribute('src','foto_idoso_femenino-fotor-20260605135312.png')
            }
        }
        res.style.textAlign = 'center'
        img.style.width = '80px'

        res.innerHTML = `we detected ${genero} with ${idade} years old. <br>`
        res.appendChild(img)

   
}
}

 const botao = document.getElementById('reset')
 const form = document.getElementById('formulario')
 const res = document.querySelector(`div#res`)

 document.getElementById('reset').addEventListener('click', function() {
    document.getElementById('textano').value='';
    document.getElementById('mas').checked = true;
    document.getElementById('res').innerHTML = 'Fill in the information above to see the result!'

    //console.log("o botao foi clicado e limpou tudo")
 }) 