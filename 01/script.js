menu = Number(prompt("Digite de acordo com a opção: \n1- Verificar usuario\n2- Verificar se é par ou impar\n3- Tabuada"))

switch (menu) {
    case 1:

        user = prompt("Digite seu usuário: ")
        senha = Number(prompt("Digite sua senha: "))

        if(user == "lucas" && senha == 123){
            console.log("acesso permitido!")
        }
        else if(user == "lucas" && senha != 123){
            console.log("senha incorreta!")
        }
        else if(user != "lucas" && senha == 123){
            console.log("Usuário incorreto!")
        }
        else{
            console.log("Credencial negada!")
        }
            break;

    case 2:
        num = prompt("Digite um número: ")

        if(num % 2 == 0){
            console.log(`O número ${num} é par`) //concatenação com crase e ${}
        }
        else{
            console.log("o número " + num + " é ímpar") //concatenação com +
        }
        break;

    case 3:
        numero = prompt("digite um numero:")
        for(let i = 1; i <= 10; i++){
            x = numero * i
            console.log(numero + " X " + i + " = " + x)
        } 
        break;
    default:
        alert("Opção incorreta!")
        break;
}










