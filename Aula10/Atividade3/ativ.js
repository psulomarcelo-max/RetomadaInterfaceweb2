const imagem = document.querySelector('img')
imagem.addEventListener('mouseenter',() => {
    imagem.src = "'https://ichef.bbci.co.uk/ace/ws/640/cpsprodpb/bcd4/live/39d8fe60-2846-11f1-ac61-c943803d2ed3.jpg.webp'"
});
imagem.addEventListener('mouseleave',() => {
    imagem.src = "https://upload.wikimedia.org/wikipedia/commons/c/c3/Rony-Palmeiras-Santos-jan24.jpg"
})