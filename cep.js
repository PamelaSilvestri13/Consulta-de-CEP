$("#buscar").click(function () {

    let cep = $("#cep").val().trim();

    $("#resultado").html("");

    if (cep === "") {
        $("#resultado").html("Digite um CEP válido.");
        return;
    }

    $.ajax({
        url: `https://viacep.com.br/ws/${cep}/json/`,
        type: "GET",
        success: function (data) {

            if (data.erro) {
                $("#resultado").html("CEP não encontrado.");
                return;
            }

            $("#resultado").html(`
                <p><strong>Rua:</strong> ${data.logradouro}</p>
                <p><strong>Bairro:</strong> ${data.bairro}</p>
                <p><strong>Cidade:</strong> ${data.localidade}</p>
                <p><strong>Estado:</strong> ${data.uf}</p>
            `);
        },
        error: function () {
            $("#resultado").html("Erro ao consultar CEP.");
        }
    });
});