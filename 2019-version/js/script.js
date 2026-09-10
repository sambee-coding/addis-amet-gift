// 🌍 Internationalization (i18n)
// 🧠 Gemini AI Configuration
const GEMINI_API_KEY = "AIzaSyDZUn4v0BazJ28sgj4Rd5ZQvP5vyJCQSXg"; // Paste your free Gemini API key here!

const i18n = {
  en: {
    typewriter: "✨ Happy New Year/Enkutatash 2019 ✨",
    captureTitle: "✨ Happy New Year/Enkutatash 2019 ✨",
    fromSamri: "🌼 From Samri 🌼",
    btnLoading: "Consulting the AI... 🤔",
    btnReady: "Reveal My 2019 Gift 🎁",
    responses: {
      olderSibling: "Happy 2019 $NAME! 🥳\nAs my older sibling, you should be showering ME with gifts! Send money via Telebirr immediately! 💸",
      youngerSibling: "Happy 2019 $NAME! 🥳\nAs my younger sibling, you must respect your elders! Don't expect any gifts from me until you grow up! 😂",
      genericSibling: "Happy 2019 $NAME! 🥳\nAs siblings, we both know we're too broke for gifts... Let's just eat the food! 🍗",
      bestie: "Happy New Year bestie! ✨\nMay our 2019 be filled with more gossip, less stress, and hopefully you paying for our next coffee! ☕😂",
      enemy: "Oh... it's you, $NAME. 😒\nHappy 2019 I guess. May you finally find some peace (and better taste)! Bye! ✌️",
      general: "Happy Ethiopian New Year 2019, $NAME! 🎊\nYou are a special $RELATION to me. Wishing you a year as sweet as Mar (Honey)! 🍯",
      giftGreat: "\n\nNice choice bringing $GIFT! You are officially invited to my house! 🥂🥳",
      giftMyself: "\n\nYou are just bringing \"$GIFT\"? 😭 The audacity... At least help us wash the dishes! 🍽️",
      giftMoney: "\n\nAh, $GIFT! You speak my language! 🤑 Come right in, VIP treatment for you!",
      giftDefault: "\n\nI guess \"$GIFT\" is acceptable... just don't come empty handed! Happy Holiday! 🎁✨"
    },
    alerts: {
      shareUnsupported: "Native sharing is not supported on your browser! Use the Download button instead. ⬇️",
      shareError: "Something went wrong while trying to share!"
    }
  },
  am: {
    typewriter: "✨ እንኳን አደረሳችሁ! 2019 ✨",
    captureTitle: "✨ እንኳን አደረሳችሁ! 2019 ✨",
    fromSamri: "🌼 ከሳምሪ 🌼",
    btnLoading: "AI በማሰብ ላይ ነው... 🤔",
    btnReady: "የ2019 ስጦታዬን አሳየኝ 🎁",
    responses: {
      olderSibling: {
        male: "እንኳን አደረሰህ ታላቅ ወንድሜ $NAME! 🥳\nእንደ ታላቅ ወንድም ለታናሽ ስጦታ እንደሚሰጥ ታውቃለህ! አሁን በቴሌብር ገንዘብ ላክልኝ! 💸",
        female: "እንኳን አደረሰሽ ታላቅ እህቴ $NAME! 🥳\nእንደ ታላቅ እህት ለታናሽ ስጦታ እንደሚሰጥ ታውቂያለሽ! አሁን በቴሌብር ገንዘብ ላኪልኝ! 💸",
        unknown: "እንኳን አደረሰህ/ሽ ታላቅ $NAME! 🥳\nእንደ ታላቅ ለታናሽ ስጦታ እንደሚሰጥ ታውቃለህ/ሽ! አሁን በቴሌብር ገንዘብ ላክልኝ/ኪልኝ! 💸"
      },
      youngerSibling: {
        male: "እንኳን አደረሰህ ታናሽ ወንድሜ $NAME! 🥳\nእንደ ታናሽ ታላቅህን ማክበር አለብህ! እስክታድግ ከእኔ ስጦታ እንዳትጠብቅ! 😂",
        female: "እንኳን አደረሰሽ ታናሽ እህቴ $NAME! 🥳\nእንደ ታናሽ ታላቅሽን ማክበር አለብሽ! እስክታድጊ ከእኔ ስጦታ እንዳትጠብቂ! 😂",
        unknown: "እንኳን አደረሰህ/ሽ ታናሽ $NAME! 🥳\nእንደ ታናሽ ታላቅህን/ሽን ማክበር አለብህ/ሽ! እስክታድግ/ጊ ከእኔ ስጦታ እንዳትጠብቅ/ቂ! 😂"
      },
      genericSibling: {
        male: "እንኳን አደረሰህ ወንድሜ $NAME! 🥳\nስጦታ ለመግዛት አቅም እንደሌለን ሁለታችንም እናውቃለን... ዝም ብለን እንብላ! 🍗",
        female: "እንኳን አደረሰሽ እህቴ $NAME! 🥳\nስጦታ ለመግዛት አቅም እንደሌለን ሁለታችንም እናውቃለን... ዝም ብለን እንብላ! 🍗",
        unknown: "እንኳን አደረሰህ/ሽ $NAME! 🥳\nስጦታ ለመግዛት አቅም እንደሌለን ሁለታችንም እናውቃለን... ዝም ብለን እንብላ! 🍗"
      },
      bestie: {
        male: "እንኳን አደረሰህ የኔ ምርጥ! ✨\n2019 በብዙ ወሬ እና በትንሽ ጭንቀት የተሞላ ይሁን... እናም ቀጣይ ቡና አንተ እንደምትከፍል ተስፋ አደርጋለሁ! ☕😂",
        female: "እንኳን አደረሰሽ የኔ ምርጥ! ✨\n2019 በብዙ ወሬ እና በትንሽ ጭንቀት የተሞላ ይሁን... እናም ቀጣይ ቡና አንቺ እንደምትከፍዪ ተስፋ አደርጋለሁ! ☕😂",
        unknown: "እንኳን አደረሰን የኔ ምርጥ! ✨\n2019 በብዙ ወሬ እና በትንሽ ጭንቀት የተሞላ ይሁን... እናም ቀጣይ ቡና አንተ/ቺ እንደምትከፍል/ይ ተስፋ አደርጋለሁ! ☕😂"
      },
      enemy: {
        male: "ኦህ... አንተ ነህ እንዴ $NAME 😒\nመልካም አዲስ አመት። በዚህ አመት ሰላም እንደምታገኝ ተስፋ አደርጋለሁ! ቻው! ✌️",
        female: "ኦህ... አንቺ ነሽ እንዴ $NAME 😒\nመልካም አዲስ አመት። በዚህ አመት ሰላም እንደምታገኚ ተስፋ አደርጋለሁ! ቻው! ✌️",
        unknown: "ኦህ... አንተ/ቺ ነህ/ሽ እንዴ $NAME 😒\nመልካም አዲስ አመት። በዚህ አመት ሰላም እንደምታገኝ/ኚ ተስፋ አደርጋለሁ! ቻው! ✌️"
      },
      general: {
        male: "እንኳን ለ2019 አዲስ አመት አደረሰህ $NAME! 🎊\nለእኔ ልዩ $RELATION ነህ። እንደ ማር የጣፈጠ አመት ይሁንልህ! 🍯",
        female: "እንኳን ለ2019 አዲስ አመት አደረሰሽ $NAME! 🎊\nለእኔ ልዩ $RELATION ነሽ። እንደ ማር የጣፈጠ አመት ይሁንልሽ! 🍯",
        unknown: "እንኳን ለ2019 አዲስ አመት አደረሰህ/ሽ $NAME! 🎊\nለእኔ ልዩ $RELATION ነህ/ሽ። እንደ ማር የጣፈጠ አመት ይሁንልህ/ሽ! 🍯"
      },
      giftGreat: {
        male: "\n\n$GIFT ማምጣትህ አሪፍ ነው! በይፋ ወደ ቤቴ ተጋብዘሃል! 🥂🥳",
        female: "\n\n$GIFT ማምጣትሽ አሪፍ ነው! በይፋ ወደ ቤቴ ተጋብዘሻል! 🥂🥳",
        unknown: "\n\n$GIFT ማምጣትህ/ሽ አሪፍ ነው! በይፋ ወደ ቤቴ ተጋብዘሃል/ሻል! 🥂🥳"
      },
      giftMyself: {
        male: "\n\n\"$GIFT\" ብቻ ነው የምታመጣው? 😭 ጉድ እኮ ነው... ቢያንስ እቃ እንድናጥብ እርዳን! 🍽️",
        female: "\n\n\"$GIFT\" ብቻ ነው የምታመጪው? 😭 ጉድ እኮ ነው... ቢያንስ እቃ እንድናጥብ እርጂን! 🍽️",
        unknown: "\n\n\"$GIFT\" ብቻ ነው የምታመጣው/ጪው? 😭 ጉድ እኮ ነው... ቢያንስ እቃ እንድናጥብ እርዳን/ጂን! 🍽️"
      },
      giftMoney: {
        male: "\n\nአሃ! $GIFT! ቋንቋዬን ተናገርክ! 🤑 ግባ፣ ልዩ መስተንግዶ ይጠብቅሃል!",
        female: "\n\nአሃ! $GIFT! ቋንቋዬን ተናገርሽ! 🤑 ግቢ፣ ልዩ መስተንግዶ ይጠብቅሻል!",
        unknown: "\n\nአሃ! $GIFT! ቋንቋዬን ተናገርክ/ሽ! 🤑 ግባ/ቢ፣ ልዩ መስተንግዶ ይጠብቅሃል/ሻል!"
      },
      giftDefault: {
        male: "\n\n\"$GIFT\" ማምጣት መጥፎ አይደለም... ብቻ ባዶ እጅህን እንዳትመጣ! መልካም በዓል! 🎁✨",
        female: "\n\n\"$GIFT\" ማምጣት መጥፎ አይደለም... ብቻ ባዶ እጅሽን እንዳትመጪ! መልካም በዓል! 🎁✨",
        unknown: "\n\n\"$GIFT\" ማምጣት መጥፎ አይደለም... ብቻ ባዶ እጅህን/ሽን እንዳትመጣ/ጪ! መልካም በዓል! 🎁✨"
      }
    },
    alerts: {
      shareUnsupported: "ማጋራት በዚህ ብሮውዘር አይሰራም! በምትኩ አውርድ የሚለውን ይጫኑ። ⬇️",
      shareError: "በማጋራት ጊዜ ስህተት ተፈጥሯል!"
    }
  }
};

let currentLang = 'en';

// 🔗 Custom URL Sharing logic
const urlParams = new URLSearchParams(window.location.search);
const fromName = urlParams.get('from');
if (fromName) {
  i18n.en.fromSamri = `🌼 From ${fromName} 🌼`;
  i18n.am.fromSamri = `🌼 ከ ${fromName} 🌼`;
  const footerLink = document.querySelector("footer .footer-text a");
  if (footerLink) {
    footerLink.innerText = fromName;
    footerLink.href = "#"; // Disable instagram link if it's customized
  }
}

// Helper to get response string
function getResp(key, gender) {
  if (currentLang === 'en') {
    return i18n.en.responses[key];
  } else {
    return i18n.am.responses[key][gender];
  }
}

// 🎉 Typewriter Effect
let typeWriterText = i18n[currentLang].typewriter;
let i = 0;
let typeWriterTimeout;

function typeWriter() {
  if (i < typeWriterText.length) {
    document.getElementById("typewriter").innerHTML += typeWriterText.charAt(i);
    i++;
    typeWriterTimeout = setTimeout(typeWriter, 100);
  }
}
window.onload = () => {
  typeWriter();
};

function changeLanguage(lang) {
  currentLang = lang;
  
  // Update static text
  document.querySelectorAll('[data-i18n-en]').forEach(el => {
    el.innerHTML = el.getAttribute(`data-i18n-${lang}`);
  });
  
  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder-en]').forEach(el => {
    el.placeholder = el.getAttribute(`data-i18n-placeholder-${lang}`);
  });

  // Restart typewriter
  clearTimeout(typeWriterTimeout);
  document.getElementById("typewriter").innerHTML = "";
  i = 0;
  typeWriterText = i18n[lang].typewriter;
  typeWriter();
  
  // Update capture title & footer
  document.getElementById("captureTitle").innerText = i18n[lang].captureTitle;
  document.querySelector("#captureCard div:last-child").innerText = i18n[lang].fromSamri;

  // Toggle buttons
  document.getElementById("langEn").classList.toggle("active", lang === "en");
  document.getElementById("langAm").classList.toggle("active", lang === "am");
}

document.getElementById("langEn").addEventListener("click", () => changeLanguage("en"));
document.getElementById("langAm").addEventListener("click", () => changeLanguage("am"));


// 🌼 Floating Adey Abeba Particles
function createParticle() {
  const particle = document.createElement("div");
  particle.classList.add("adey-flower");

  const container = document.getElementById("particles-bg");
  
  // random X position
  particle.style.left = Math.random() * 100 + "vw";
  // random scale for variation
  const scale = Math.random() * 0.8 + 0.5;
  particle.style.transform = `scale(${scale})`;
  // random animation duration
  particle.style.animationDuration = (Math.random() * 3 + 3) + "s";

  container.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 6000);
}

setInterval(createParticle, 300);

// 🤖 Fetch Gender from API
async function predictGender(name) {
  if (!name || name === "stranger" || name === "እንግዳ") return "unknown";
  
  const firstName = name.split(" ")[0]; // Use first name only
  try {
    const response = await fetch(`https://api.genderize.io/?name=${firstName}`);
    const data = await response.json();
    if (data && data.gender) {
      return data.gender; // "male" or "female"
    }
  } catch (error) {
    console.log("Gender API failed", error);
  }
  return "unknown";
}

// 🧠 Generate Gift Message using Gemini API
async function generateAiGiftMessage(name, relation, gift, lang, gender) {
  const languageStr = lang === 'am' ? 'Amharic' : 'English';
  let genderInstruction = "";
  if (lang === 'am') {
    if (gender === 'male') genderInstruction = "Use male pronouns (አንተ, አደረሰህ).";
    else if (gender === 'female') genderInstruction = "Use female pronouns (አንቺ, አደረሰሽ).";
    else genderInstruction = "Use generic pronouns.";
  }

  const prompt = `You are a hilarious, chaotic, and highly sarcastic Ethiopian celebrating Enkutatash (New Year). 
The person talking to you is named ${name}. They are your ${relation}. They just brought you ${gift} as a holiday gift.
Your job is to ROAST them or hype them up based on their gift. If the gift is bad/cheap (or "nothing"), drag them ruthlessly using funny Ethiopian guilt-trips and drama. If the gift is good, act over-the-top excited but still slightly sarcastic. 

Here are examples of the exact chaotic, dramatic tone you MUST use:
Example 1 (Bad gift): "Wow. You brought nothing?! After I cooked Doro Wot for 5 hours, you show up empty-handed?! Please don't even talk to me right now, my blood pressure is rising. 🙄😠"
Example 2 (Good gift): "Woyyaneee! 🍾 A whole cake?! Did you win the lottery or something?! Finally, you do something right in your life! Come in, come in, the favorite child has arrived! 🎉💃"

Make the response exactly 2-3 short sentences. Use lots of emojis! Be extremely memorable, funny, and dramatic. 
Write the response completely in ${languageStr}. ${genderInstruction} Do not use quotation marks.`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.9, maxOutputTokens: 150 }
      })
    });
    
    if (!response.ok) throw new Error("API Error");
    const data = await response.json();
    return data.candidates[0].content.parts[0].text.trim();
  } catch (error) {
    console.error("Gemini AI failed, falling back...", error);
    return null;
  }
}

// 🎁 Gift Button Logic
const btn = document.getElementById("giftBtn");
const afterBox = document.getElementById("afterBox");
const aiBadge = document.getElementById("aiBadge");
const aiGenderText = document.getElementById("aiGenderText");

btn.addEventListener("click", async () => {
  const rawName = document.querySelector(".name").value.trim();
  const name = rawName || (currentLang === 'am' ? "እንግዳ" : "stranger");
  const relation = document.querySelector(".relation").value.trim().toLowerCase() || (currentLang === 'am' ? "ጓደኛ" : "friend");
  const broughtGift = document.querySelector(".gift").value.trim().toLowerCase() || (currentLang === 'am' ? "ምንም" : "nothing");
  
  // UI Loading State
  const originalBtnText = btn.innerText;
  btn.innerText = i18n[currentLang].btnLoading;
  btn.disabled = true;
  afterBox.style.display = "none";
  aiBadge.style.display = "none";

  // AI Prediction
  const gender = await predictGender(rawName);
  
  // Restore Button UI
  btn.innerText = originalBtnText;
  btn.disabled = false;

  // Show AI Badge if predicted successfully
  if (gender !== "unknown" && rawName) {
    const genderEmoji = gender === 'male' ? "Male 🤴" : "Female 👸";
    aiGenderText.innerText = genderEmoji;
    aiBadge.style.display = "block";
  }
  
  let message = "";
  
  // 🧠 Attempt to use Gemini LLM if key is provided
  if (GEMINI_API_KEY) {
    btn.innerText = currentLang === 'am' ? "AI እየፃፈ ነው... ✍️" : "AI is writing your response... ✍️";
    btn.disabled = true;
    const aiMessage = await generateAiGiftMessage(name, relation, broughtGift, currentLang, gender);
    if (aiMessage) {
      message = aiMessage;
    }
    // Restore Button UI again after text generation
    btn.innerText = originalBtnText;
    btn.disabled = false;
  }
  
  // Fallback to keyword matcher if AI fails or no key
  if (!message) {
    // Funny Relationship logic
    if (relation.includes("brother") || relation.includes("sister") || relation.includes("sibling") || relation.includes("ወንድም") || relation.includes("እህት")) {
      if (relation.includes("older") || relation.includes("big") || relation.includes("ታላቅ") || relation.includes("elder")) {
        message = getResp('olderSibling', gender).replace("$NAME", name);
      } else if (relation.includes("younger") || relation.includes("little") || relation.includes("ታናሽ")) {
        message = getResp('youngerSibling', gender).replace("$NAME", name);
      } else {
        message = getResp('genericSibling', gender).replace("$NAME", name);
      }
    } else if (relation.includes("bestie") || relation.includes("best") || relation.includes("friend") || relation.includes("ጓደኛ") || relation.includes("ምርጥ")) {
      message = getResp('bestie', gender);
    } else if (relation.includes("ex") || relation.includes("enemy") || relation.includes("ጠላት")) {
      message = getResp('enemy', gender).replace("$NAME", name);
    } else {
      message = getResp('general', gender).replace("$NAME", name).replace("$RELATION", relation || (currentLang === 'am' ? 'ሰው' : 'person'));
    }

    // Gift logic addition
    if (broughtGift.includes("cake") || broughtGift.includes("drink") || broughtGift.includes("beer") || broughtGift.includes("wine") || broughtGift.includes("ኬክ") || broughtGift.includes("መጠጥ")) {
      message += getResp('giftGreat', gender).replace("$GIFT", broughtGift);
    } else if (broughtGift.includes("myself") || broughtGift.includes("nothing") || broughtGift.includes("me") || broughtGift.includes("እኔ") || broughtGift.includes("ምንም")) {
      message += getResp('giftMyself', gender).replace("$GIFT", broughtGift);
    } else if (broughtGift.includes("money") || broughtGift.includes("birr") || broughtGift.includes("cash") || broughtGift.includes("ገንዘብ") || broughtGift.includes("ብር")) {
      message += getResp('giftMoney', gender).replace("$GIFT", broughtGift);
    } else {
      message += getResp('giftDefault', gender).replace("$GIFT", broughtGift);
    }
  }

  afterBox.querySelector("p").innerText = message;
  afterBox.style.display = "block";
  document.getElementById("actionBtns").style.display = "flex";

  // 🎉 Confetti Explosion
  if (window.confetti) {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.9 },
      colors: ['#fbc02d', '#1b5e20', '#ffffff']
    });
  }

  // 🖌️ Scratch-off logic
  const scratchCanvas = document.getElementById("scratchCanvas");
  const ctx = scratchCanvas.getContext("2d");
  scratchCanvas.style.display = "block";
  
  // Set accurate dimensions
  scratchCanvas.width = scratchCanvas.offsetWidth;
  scratchCanvas.height = scratchCanvas.offsetHeight;
  
  // Fill the canvas with a solid "scratch-off" color
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#808080"; 
  ctx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);
  
  // Draw instruction text
  ctx.font = "bold 20px Outfit, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const scratchText = currentLang === 'am' ? "ስጦታዎን ለማየት ይፈቅፍቁ! 🎁" : "Scratch here to reveal! 🎁";
  ctx.fillText(scratchText, scratchCanvas.width / 2, scratchCanvas.height / 2);

  // Enable erasing
  ctx.globalCompositeOperation = "destination-out";

  let isDrawing = false;

  function scratch(e) {
    if (!isDrawing) return;
    // Prevent scrolling while scratching on mobile
    if (e.cancelable) e.preventDefault();
    
    const rect = scratchCanvas.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();
  }

  scratchCanvas.onmousedown = () => isDrawing = true;
  scratchCanvas.ontouchstart = (e) => {
    isDrawing = true;
    scratch(e);
  };
  window.addEventListener('mouseup', () => isDrawing = false);
  window.addEventListener('touchend', () => isDrawing = false);
  scratchCanvas.onmousemove = scratch;
  scratchCanvas.ontouchmove = scratch;
});

// 📋 Copy Logic
document.getElementById("copyBtn").addEventListener("click", () => {
  const textMsg = document.querySelector("#afterBox p").innerText;
  navigator.clipboard.writeText(textMsg).then(() => {
    alert(currentLang === 'am' ? "ጽሑፉ ተቀድቷል!" : "Copied to clipboard!");
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
});

// 📸 Download Logic
document.getElementById("downloadBtn").addEventListener("click", () => {
  const box = document.getElementById("captureCard");
  const textMsg = document.querySelector("#afterBox p").innerText;
  document.getElementById("captureText").innerText = textMsg;
  
  html2canvas(box, { scale: 2 }).then(canvas => {
    const link = document.createElement("a");
    link.download = "Enkutatash_Gift_2019.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});

// 📤 Share Logic
document.getElementById("shareBtn").addEventListener("click", async () => {
  const box = document.getElementById("captureCard");
  const textMsg = document.querySelector("#afterBox p").innerText;
  document.getElementById("captureText").innerText = textMsg;
  
  try {
    const canvas = await html2canvas(box, { scale: 2 });
    canvas.toBlob(async (blob) => {
      const file = new File([blob], "Enkutatash_Gift_2019.png", { type: "image/png" });
      
      // Attempt to share the generated image file first
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'My 2019 Enkutatash Gift! 🌼',
          text: 'Look at the Enkutatash gift message I got! ✨',
          files: [file]
        });
      } else if (navigator.share) {
        // Fallback to text sharing if file sharing is not supported
        await navigator.share({
          title: 'My 2019 Enkutatash Gift! 🌼',
          text: textMsg
        });
      } else {
        alert(i18n[currentLang].alerts.shareUnsupported);
      }
    }, "image/png");
  } catch (err) {
    console.log('Error sharing:', err);
    alert(i18n[currentLang].alerts.shareError);
  }
});

// ⭐ Star Button Logic
const starBtn = document.getElementById("starBtn");

if (starBtn) {
  starBtn.addEventListener("click", () => {
    // Open the GitHub repo in a new tab so they can star it!
    window.open("https://github.com/sambee-coding/addis-amet-gift", "_blank");
  });
}
