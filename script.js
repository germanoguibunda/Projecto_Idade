function Verificar(){
    var data=new Date()
    var ano=data.getFullYear()
    var fano=document.getElementById('txtano')
    var res=document.querySelector('div#res')
    if (fano.value.length==0 || fano.value>ano){
        alert('Verifique os dados e tente Novamente')
    }else{
        fsex = document.getElementsByName('radsex')
        idade = ano - Number(fano.value)
        genero= ''
        img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if(fsex[0].checked){
            genero='Homem'
            if (idade>=0 && idade <4){
                img.setAttribute('src', 'crianca1.png')
            }else if(idade < 16){
                img.setAttribute('src', 'adolescente1.png')
            }else if(idade < 32){
                img.setAttribute('src', 'jovem1.png')
            }else if(idade < 64){
                img.setAttribute('src', 'senhor.png')
            }else{
                img.setAttribute('src', 'idoso.png')
            }
        }else if(fsex[1].checked){
            genero='Mulher'
            if (idade>=0 && idade <4){
                img.setAttribute('src', 'crianca2.png')
            }else if(idade < 16){
                img.setAttribute('src', 'adolescente2.png')
            }else if(idade < 32){
                img.setAttribute('src', 'jovem2.png')
            }else if(idade < 64){
                img.setAttribute('src', 'senhora.png')
            }else{
                img.setAttribute('src', 'idosa.png')
            }
        }
        res.style.texAlign='center'
        res.innerHTML=`Detectamos ${genero} com ${idade} anos`
        res.appendChild(img)
    }
}