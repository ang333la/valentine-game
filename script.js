// --- Global Navigation --- 

function nextStage(num) { 

    document.querySelectorAll('.stage').forEach(s => s.classList.remove('active')); 

    const target = document.getElementById(`stage-${num}`); 

    if (target) target.classList.add('active'); 

} 

 

// --- Stage 2: Light Toggle --- 

function checkToggle() { 

    if (document.getElementById('mode-toggle').checked) { 

        document.body.style.backgroundColor = "#4a000e"; 

        document.getElementById('toggle-hint').classList.remove('hidden'); 

        document.getElementById('stage-2-btn').classList.remove('hidden'); 

    } 

} 

 

// --- Stage 3 & 4: Riddles --- 

function checkRiddle(inputId, answer, next) { 

    const val = document.getElementById(inputId).value.toLowerCase().trim(); 

    if (val === answer) nextStage(next); 

    else alert("Wrong answer, my love!"); 

} 

 

// --- Stage 5: Heart Counter --- 

function fillHearts(num) { 

    const hearts = document.querySelectorAll('.pixel-heart'); 

    const feedback = document.getElementById('heart-feedback'); 

    const nextBtn = document.getElementById('heart-next-btn'); 

     

    hearts.forEach((h, i) => { 

        if (i < num) h.classList.add('filled'); 

        else h.classList.remove('filled'); 

    }); 

 

    const msgs = { 

        1: "I'm sad :(", 

        2: "Really, that little?!", 

        3: "What did I do to you?", 

        4: "I'm okay with that, but I'd prefer 5!", 

        5: "I love you this much as well, my love!" 

    }; 

    feedback.innerText = msgs[num]; 

    if (num === 5) nextBtn.classList.remove('hidden'); 

} 

 

// --- Stage 6: The Dragon Trial (Moving Characters) --- 

let dragonStep = 1; 

 

function handleDragonTrial() { 

    const input = document.getElementById('dragon-answer'); 

    const dragonTalk = document.getElementById('dragon-text'); 

    const questionText = document.getElementById('dragon-question'); 

    const val = input.value.toLowerCase().trim(); 

 

    // QUESTION 1 

    if (dragonStep === 1) { 

        if (val === '17' || val === '17 months') { 

            dragonStep = 2; 

            dragonTalk.innerText = "Dragon: GRRR! Correct. But you won't get this one..."; 

            questionText.innerText = "Question 2: What's the first song that you called ours?"; 

            input.value = ""; 

        } else { 

            alert("Dragon: WRONG! Think of the months, Prince!"); 

        } 

    }  

    // QUESTION 2 

    else if (dragonStep === 2) { 

        if (val === 'vorias') { 

            dragonStep = 3; 

            dragonTalk.innerText = "Dragon: HOW DO YOU KNOW THAT?! Last question... tell the truth..."; 

            questionText.innerText = "Question 3: Are my parents paying you to be with me?"; 

            input.value = ""; 

        } else { 

            alert("Dragon: That is not the song of your heart!"); 

        } 

    }  

    // QUESTION 3 (Final) 

    else if (dragonStep === 3) { 

        const validAnswers = ['yes i do', 'yes', 'no they are not', 'yes they are']; 

        if (validAnswers.includes(val)) { 

            // DEFEAT THE DRAGON 

            dragonTalk.innerText = "Dragon: NOOOO! THE TRUTH! IT BURNS!"; 

            questionText.innerText = "VICTORY! YOU DEFEATED THE DRAGON!"; 

            document.getElementById('dragon-input-area').style.display = "none"; 

 

            const dragon = document.getElementById('char-dragon'); 

            const prince = document.getElementById('char-prince'); 

 

            // 1. Dragon walks off screen 

            dragon.classList.add('dragon-exit'); 

 

            // 2. After a short delay, Prince walks to the tower 

            setTimeout(() => { 

                prince.classList.add('prince-rescue'); 

                dragonTalk.innerText = "Princess: My hero! You saved me!"; 

            }, 2000); 

 

            // 3. Proceed to the Gallery stage after the walk finishes 

            setTimeout(() => { 

                nextStage(7); 

            }, 6000); 

        } else { 

            alert("Dragon: Only the absolute truth will defeat me!"); 

        } 

    } 

} 

 

// Support function for navigation 

function nextStage(num) { 

    document.querySelectorAll('.stage').forEach(s => s.classList.remove('active')); 

    document.getElementById('stage-' + num).classList.add('active'); 

} 

function toggleImg(el) { 

    document.querySelectorAll('.img-card').forEach(c => { if(c!==el) c.classList.remove('expanded'); }); 

    el.classList.toggle('expanded'); 

} 

 

function moveNo() { 

    const btn = document.getElementById('no-btn'); 

    const x = Math.random() * (window.innerWidth - 150); 

    const y = Math.random() * (window.innerHeight - 150); 

    btn.style.position = 'fixed'; btn.style.left = x + 'px'; btn.style.top = y + 'px'; 

} 

 

function showLetter() { 

    document.getElementById('letter-overlay').classList.remove('hidden'); 

} 

 

// --- Stage 8: Final Proposal --- 

function moveNo() { 

    const btn = document.getElementById('no-btn'); 

    btn.style.position = 'fixed'; 

    btn.style.left = Math.random() * (window.innerWidth - 100) + 'px'; 

    btn.style.top = Math.random() * (window.innerHeight - 100) + 'px'; 

} 

 

function showLetter() { 

    document.getElementById('letter-overlay').classList.remove('hidden'); 

} 