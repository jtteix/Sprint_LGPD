class contato {
    constructor(nome, email, cpf, sobrenome, telefone, tipoContato, aceitouTermos, aceitouNovidades){
        this.nome = nome;
        this.email = email;
        this.cpf = cpf;
        this.sobrenome = sobrenome;
        this.telefone = telefone;
        this.tipoContato = tipoContato;
        this.aceitouTermos = aceitouTermos;
        this.aceitouNovidades = aceitouNovidades;
    }
}

function Post(form) {
    window.event.preventDefault();

    let aceitouTermos = document.getElementById("chkTermos").checked;
    let aceitouNovidades = document.getElementById("chkNovidades").checked;

    let data = new contato(
        form.elements.namedItem("nome").value,
        form.elements.namedItem("email").value, 
        form.elements.namedItem("cpf").value, 
        form.elements.namedItem("sobrenome").value, 
        form.elements.namedItem("telefone").value, 
        form.elements.namedItem("contato").value,
        aceitouTermos,
        aceitouNovidades
    );

    alert(`Obrigado sr(a) ${data.nome} ${data.sobrenome}, os seus dados foram encaminhados com sucesso!`);
    console.log(data);
}

function validarConsentimento() {
    var chkTermos = document.getElementById('chkTermos');
    var btnEnviar = document.getElementById('btnEnviar');
    btnEnviar.disabled = !chkTermos.checked;
}