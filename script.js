const message = `Liebe, Mein Schatz. 
Thank you for always being there with me. Through the highs and lows, we stood firm. Thank you for being a lovely girlfriend who cares and is thoughtful of others. As you smile, my day brightens, and when you are down, we are around you, down with you. Without you knowing it, you affect others in ways you don’t see. Thank you for going through so much just to make others happy. You deserve the world and all the flowers you can think of. This valentine marks the 2nd time we celebrate it together. 
I Love You so much babe and I am so grateful to have you in my life. As we go through so much hardness we are still stuck together, and I appreciate everything that has happened in order for us to be here together. I Love My beautiful girl very very much, and I just want her and no one else. 
Happy Valentine’s Day 
Mi Amor. Love You Loads`;

const floatingBg = document.getElementById("floating-bg");
const ytMusic = document.getElementById("ytMusic");

const emojis = ["💖", "🌺", "🍫", "🧸"];
const snoopyImages = [
  "snoopy-flowers.jpeg",
  "snoopy-heart.jpeg",
  "snoopy-love.jpeg"
];

let floatingInterval;

/* START FLOATING BACKGROUND */
function startFloating() {
  floatingInterval = setInterval(() => {
    const useImage = Math.random() < 0.35;
    let el;

    if (useImage) {
      el = document.createElement("img");
      el.src = snoopyImages[Math.floor(Math.random() * snoopyImages.length)];
      el.className = "floating-img";
    } else {
      el = document.createElement("div");
      el.className = "floating";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    }

    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = 8 + Math.random() * 6 + "s";

    floatingBg.appendChild(el);
    setTimeout(() => el.remove(), 14000);
  }, 600);
}

startFloating();

/* SHOW LETTER */
function showLetter() {
  document.getElementById("introText").style.display = "none";
  document.getElementById("letterBox").style.display = "block";

  ytMusic.src =
    "https://www.youtube.com/embed/PDJPpG8e4n4?autoplay=1&loop=1&playlist=PDJPpG8e4n4";

  const typedText = document.getElementById("typedText");
  typedText.innerHTML = "";

  let i = 0;
  function typeWriter() {
    if (i < message.length) {
      typedText.innerHTML += message.charAt(i);
      i++;
      setTimeout(typeWriter, 30);
    }
  }

  typeWriter();
}