function validateForm() {
    const regex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/g;

    if(!regex.test(document.forms["order"]["phone"].value)){
        alert("Por favor, insira um número de telefone válido.");
        return false;
    } 

    return true;
}