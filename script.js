const contentData = {
    mission: {
        title: "MISSION",
        text: "Develop Competent and Productive Professionals with Positive Values for Sustainable Development.",
        audio: "mission.mp3"
    },
    vision: {
        title: "VISION",
        text: "A premier institution of learning in the ASEAN region by 2040.",
        audio: "vision.mp3"
    },
    values: {
        title: "CORE VALUES",
        text: `<ul class="values-list">
                <li><strong>E</strong> – Excellence</li>
                <li><strong>V</strong> – Virtue</li>
                <li><strong>S</strong> – Service</li>
                <li><strong>U</strong> – Unity</li>
               </ul>`,
        audio: "values.mp3"
    },
    hymn: {
        title: "EVSU HYMN",
        text: `<div class="hymn-text">There’s a dawn of a new day breaking
There’s a ray of light reaching
Every corner of the land
It’s radiance keeps on spreading
Bringing hope and strength and life

There’s a flame that keeps on burning
Touching the mind, the heart and the soul
Sending Knowledge truth, love, and wisdom
abundant blessings from GOD above

(Refrain)
Beloved Eastern Visayas State University
Your blessed flame shall forever burn in our hearts
We give you utmost commitment and dedication
You shall shine with pride throughout the nation

(Coda)
Shine with gladsome light
Oh alma mater dear
Lead our steps to path of excellence
Success, fulfillment and glory awaits.

(Refrain)
Beloved Eastern Visayas State University
Your blessed flame shall forever burn in our hearts
We give you utmost commitment and dedication
You shall shine with pride throughout the nation.</div>`,
        audio: "hymn.mp3"
    }
};

function updateContent(section, btnElement) {
  
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    if(btnElement) {
        btnElement.classList.add('active');
    }

    const data = contentData[section];

  
    const textContainer = document.getElementById('text-container');
    const titleElement = document.getElementById('main-title');
    const audioPlayer = document.getElementById('audio-player');
    const audioSource = document.getElementById('audio-source');

   
    audioSource.src = data.audio;
    audioPlayer.load(); 

    textContainer.classList.remove('visible');
    

    titleElement.style.animation = 'none';
    titleElement.offsetHeight; 
    titleElement.style.animation = 'fadeInDown 0.6s forwards';


    setTimeout(() => {
       
        titleElement.textContent = data.title;
        textContainer.innerHTML = data.text;
        
    
        textContainer.classList.add('visible');
    }, 300);
}