onload = () =>{
    document.body.classList.remove("container");
    document.addEventListener("click", () => {
  const music = document.getElementById("bg-music");
  music.volume = .10;
  if (music.paused) music.play();
});
};