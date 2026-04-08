function BuscarFilme() { 
  const input = $("#poster").val();
  const apiKey = "25a96b0d";
  const url = `https://www.omdbapi.com/?s=${input}&apikey=${apiKey}`;

  console.log("URL:", url);

  $.ajax({
    url: url,
    method: "GET",
    success: function(dados) {
      console.log("Resposta:", dados);

      const resultado = $("#resultado");
      resultado.html("");

      if (dados.Search) {
        dados.Search.forEach(function(filme) {
          resultado.append(`
            <div>
            <img src="${filme.Poster}" width="150">
              <h3>${filme.Title}</h3>
              <p>Ano: ${filme.Year}</p>
              
              
            </div>
            <hr>
          `);
        });
      } else {
        resultado.html("Nenhum resultado encontrado.");
      }
    },

  });
}