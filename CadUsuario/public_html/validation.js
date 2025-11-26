$(document).ready(function() {
    
    // Adiciona método de validação para aceitar apenas letras e espaços (incluindo acentos)
    $.validator.addMethod("letras", function(value, element) {
        return this.optional(element) || /^[a-zA-Z\u00C0-\u00FF\s]+$/i.test(value);
    }, "Por favor, digite apenas letras.");

    // Adiciona método de validação para formato de CEP (00000-000)
    $.validator.addMethod("cep", function(value, element) {
        return this.optional(element) || /^[0-9]{5}-[0-9]{3}$/.test(value);
    }, "Por favor, digite um CEP válido (ex: 12345-000).");

    // Configuração da validação
    $("#formCadastro").validate({
        // Regras de validação baseadas no 'name' do input
        rules: {
            nome: {
                required: true,
                minlength: 2,
                letras: true
            },
            sobrenome: {
                required: true,
                minlength: 2,
                letras: true
            },
            email: {
                required: true,
                email: true
            },
            senha: {
                required: true,
                minlength: 8
            },
            cep: {
                required: true,
                cep: true // Usa o método customizado criado acima
            },
            rua: "required",
            bairro: "required",
            cidade: {
                required: true,
                letras: true
            },
            estado: {
                required: true,
                minlength: 2,
                maxlength: 2
            },
            numero: {
                required: true,
                digits: true
            }
        },
        // Mensagens personalizadas (opcional, pois o plugin tem padrão, mas bom para UX)
        messages: {
            nome: {
                required: "O campo nome é obrigatório.",
                minlength: "O nome deve ter pelo menos 2 caracteres."
            },
            sobrenome: {
                required: "O campo sobrenome é obrigatório.",
                minlength: "O sobrenome deve ter pelo menos 2 caracteres."
            },
            email: {
                required: "O campo e-mail é obrigatório.",
                email: "Por favor, insira um e-mail válido."
            },
            senha: {
                required: "A campo senha é obrigatório.",
                minlength: "A senha deve ter no mínimo 8 caracteres."
            },
            cep: {
                required: "O campo cep é obrigatório."
            },
            rua: {
                required: "O campo rua é obrigatório."
            },
            bairro: {
                required: "O campo bairro é obrigatório."
            },
            cidade: {
                required: "O campo cidade é obrigatório."
            },
            estado: {
                required: "O campo estado é obrigatório."
            },
            numero: {
                required: "O campo número é obrigatório."
            }
        },
        
        // INTEGRAÇÃO COM BOOTSTRAP 5 (Estilos de erro)
        errorElement: "div",
        errorClass: "invalid-feedback", // Classe de texto de erro do Bootstrap
        
        highlight: function(element, errorClass, validClass) {
            // Adiciona a borda vermelha ao input
            $(element).addClass("is-invalid").removeClass("is-valid");
        },
        
        unhighlight: function(element, errorClass, validClass) {
            // Remove a borda vermelha e adiciona a verde (opcional)
            $(element).removeClass("is-invalid").addClass("is-valid");
        },

        errorPlacement: function(error, element) {
            // Garante que a mensagem de erro apareça logo após o input
            error.insertAfter(element);
        }
    });
});
