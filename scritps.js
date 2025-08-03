
let botao = document.getElementById("botao-pergunta")
    let menu = document.getElementById("pergunta")
    let imagem = document.getElementById("imagem-pergunta") 

    function abacate(){
        if(menu.style.display == "block") {
            menu.style.display = "none"
            imagem.id = "imagem-pergunta"
        } else {
            menu.style.display = "block"
            imagem.id = "imagem-pergunta-girar"
        }

    }

    botao.addEventListener("click", abacate)


    document.getElementById('seletor-idioma').addEventListener('change', function () {
    if (this.value === 'en') {
        document.querySelector('h1').textContent = 'Movies, series and much more. No limits.';
        document.getElementById('paragrafo-assista').textContent = 'Watch anywhere. Cancel anytime.';
        document.getElementById('paragrafo-pronto').textContent = 'Ready to watch? Enter your email to create or restart your membership.';
        document.getElementById('botao-entrar').textContent = 'Sign In';
        document.getElementById('botao-email').innerHTML = 'Let\'s go <img src="./assests/seta.svg" alt="arrow">';
        document.getElementById('botao-pergunta').innerHTML = 'What is Netflix? <img id="imagem-pergunta" src="./assests/fechar.svg">';
        document.querySelectorAll('.paragrafo-pergunta')[0].textContent = 'Netflix is an online streaming service offering a wide variety of award-winning TV shows, movies, and documentaries on thousands of internet-connected devices.';
        document.querySelectorAll('.paragrafo-pergunta')[1].textContent = 'You can watch as much as you want, whenever you want, without a single commercial – all for one low monthly price. There’s always something new to discover, and new TV shows and movies are added every week!';
    } else {
        document.querySelector('h1').textContent = 'Filmes, séries e muito mais. Sem limites.';
        document.getElementById('paragrafo-assista').textContent = 'Assista onde quiser. Cancele quando quiser.';
        document.getElementById('paragrafo-pronto').textContent = 'Pronto para assistir? Informe seu email para criar ou reiniciar sua assinatura.';
        document.getElementById('botao-entrar').textContent = 'Entrar';
        document.getElementById('botao-email').innerHTML = 'Vamos lá <img src="./assests/seta.svg" alt="seta">';
        document.getElementById('botao-pergunta').innerHTML = 'O que é a Netflix ?<img id="imagem-pergunta" src="./assests/fechar.svg">';
        document.querySelectorAll('.paragrafo-pergunta')[0].textContent = 'A Netflix é um serviço de transmissão online que oferece uma ampla variedade de séries, filmes e documentários premiados em milhares de aparelhos conectados à internet.';
        document.querySelectorAll('.paragrafo-pergunta')[1].textContent = 'Você pode assistir a quantos filmes e séries quiser, quando e onde quiser, sem comerciais – tudo por um preço mensal bem acessível. Aqui você sempre encontra novidades. A cada semana, adicionamos novas séries e filmes.';
    }
});

document.getElementById('logo-netflix').addEventListener('click', function() {
        const audio = document.getElementById('audio-tudum');
        audio.currentTime = 0;
        audio.play();
    });