const basePos = ["good","happy","awesome","great","fantastic"];
const baseNeg = ["bad","sad","horrible","terrible","late"];

function analyzeSentence(sentence, posWords, negWords){
  let words = sentence.toLowerCase().split(/\W+/);
  let score = 0;
  words.forEach((w,i)=>{
    if (w === "not" && i+1 < words.length) {
      if (posWords.includes(words[i+1])) score -= 1;
      else if (negWords.includes(words[i+1])) score += 1;
    }
    else if (w === "very" && i+1 < words.length) {
      if (posWords.includes(words[i+1])) score += 2;
      else if (negWords.includes(words[i+1])) score -= 2;
    }
    else {
      if (posWords.includes(w)) score += 1;
      if (negWords.includes(w)) score -= 1;
    }
  });
  if(score>0) return "😊 Positive";
  else if(score<0) return "☹️ Negative";
  else return "😐 Neutral";
}

function analyze1(){
  let s = document.getElementById("sentence1").value;
  document.getElementById("result1").innerText = analyzeSentence(s, basePos, baseNeg);
}

let userPos = [], userNeg = [];
function teach(){
  let w = document.getElementById("word").value.toLowerCase();
  let l = document.getElementById("label").value;
  if(l==="pos") userPos.push(w); else userNeg.push(w);
  alert(`Learned: ${w} is ${l}`);
}
function updateEmoji(sentiment) {
  const header = document.querySelector(".header h1");
  if (sentiment === "positive") {
    header.innerHTML = "😊 Sentiment Explorer Dashboard";
  } else if (sentiment === "negative") {
    header.innerHTML = "☹️ Sentiment Explorer Dashboard";
  } else {
    header.innerHTML = "😐 Sentiment Explorer Dashboard";
  }
}

function analyze2(){
  let s = document.getElementById("sentence2").value;
  document.getElementById("result2").innerText = analyzeSentence(
    s,
    basePos.concat(userPos),
    baseNeg.concat(userNeg)
  );
}
