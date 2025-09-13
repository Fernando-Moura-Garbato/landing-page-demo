let clientsArray = ['joao.jpg', 'rosa.jpg', 'eric.jpg']
currentIndex = 0



document.getElementById('proximo').addEventListener('click', function() {
    if(currentIndex === 2){
        currentIndex = 0
    } else {
        currentIndex += 1
    }
    console.log(currentIndex)

    document.getElementById('cliente').src = `assets/img/${clientsArray[currentIndex]}`
    document.getElementById('saying').innerText = {
    0: '"Entrega super rápida, recomendo demais!" - João',
    1: '"A melhor pizza que já comi na vida!" - Rosa',
    2: '"Atendimento excelente e pizza deliciosa!" - Eric'
    }[currentIndex]
})

document.getElementById('anterior').addEventListener('click', function() {
    if(currentIndex == 0){
        currentIndex = 2
    } else {
        currentIndex = currentIndex - 1
    }

    document.getElementById('cliente').src = `assets/img/${clientsArray[currentIndex]}`
    document.getElementById('saying').innerText = {
    0: '"Entrega super rápida, recomendo demais!" - João',
    1: '"A melhor pizza que já comi na vida!" - Rosa',
    2: '"Atendimento excelente e pizza deliciosa!" - Eric'
    }[currentIndex]
})