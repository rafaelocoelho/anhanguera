$("#inputCep").blur(function() {

    // 1. Limpa o CEP deixando apenas números
    var cep = $(this).val().replace(/\D/g, '');

    // 2. Verifica se o campo possui valor informado
    if (cep != "") {

        // 3. Expressão regular para validar o formato do CEP (8 dígitos)
        var validacep = /^[0-9]{8}$/;

        // 4. Valida o formato do CEP
        if(validacep.test(cep)) {

            // Preenche os campos com "..." enquanto consulta
            $("#inputRua").val("...");
            $("#inputBairro").val("...");
            $("#inputCidade").val("...");
            $("#inputEstado").val("..."); // Caso seja input text
            // Se for <select>, pode ser necessário ajustar diferentemente

            // 5. Consulta o webservice viacep.com.br/
            $.getJSON("https://viacep.com.br/ws/"+ cep +"/json/?callback=?", function(dados) {

                if (!("erro" in dados)) {
                    // Atualiza os campos com os valores da consulta
                    $("#inputRua").val(dados.logradouro);
                    $("#inputBairro").val(dados.bairro);
                    $("#inputCidade").val(dados.localidade);
                    $("#inputEstado").val(dados.uf);

                    // Foca no campo número para o usuário digitar
                    $("#inputNumero").focus();
                } 
                else {
                    // CEP pesquisado não foi encontrado
                    limpa_formulário_cep();
                    alert("CEP não encontrado.");
                }
            });
        } 
        else {
            // CEP é inválido
            limpa_formulário_cep();
            alert("Formato de CEP inválido.");
        }
    } 
    else {
        // CEP sem valor, limpa formulário
        limpa_formulário_cep();
    }
});

// Função auxiliar para limpar os campos
function limpa_formulário_cep() {
    // Limpa valores do formulário de cep
    $("#inputRua").val("");
    $("#inputBairro").val("");
    $("#inputCidade").val("");
    $("#inputEstado").val("");
}
