function carregar () {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagen')
    var data = new Date()
    var hora = data.getHours()
    //var hora = 1
    msg.innerHTML = `Agora são ${hora} horas.`
    if (hora >= 6 && hora < 12) {
        //BOM DIA!
        img.src = `manharedon250.png`
        document.body.style.background = '#ffd970'
    }else if (hora >= 12 && hora < 18) {
        //BOA TARDE!
        img.src = `diaredon250.png`
        document.body.style.background = '#98c0e7'
    }else if (hora >= 18 && hora < 24) {
        //BOA NOITE!
        img.src = `noiteredon250.png`
        document.body.style.background = '#013851'
    }else if (hora >= 0 && hora < 6) {
        //BOA MADRUGADA!
        img.src = `madrugadaredon250.png`
        document.body.style.background = '#b96421'
    }
}
