
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import * as firestore from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD4l2e92NUAlA_x8z9soeRf6gQZO67yvto",
  authDomain: "individualprojcourseprotodb.firebaseapp.com",
  databaseURL: "https://individualprojcourseprotodb-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "individualprojcourseprotodb",
  storageBucket: "individualprojcourseprotodb.firebasestorage.app",
  messagingSenderId: "445331194759",
  appId: "1:445331194759:web:89e4b34fcdd505a0030922",
  measurementId: "G-5XW5M43PHK"
};

const app = initializeApp(firebaseConfig);
const db = firestore.getFirestore(app);

// Creates 1 unique document ID per participant session
let userDocRef;

//Here i need to make sure that the unique id can be updated after the scenarios, in other words, when the questionnaire is performed.
if(document.getElementById("mapLocation")){
    userDocRef = firestore.doc(firestore.collection(db, "participants"));
    sessionStorage.setItem("participantID", userDocRef.id); //sessionStorage is temp memory on browser
} else if(sessionStorage.getItem("participantID")){ //This is when we get to the questionnare, this will save the data from there to the current user
    const savedID = sessionStorage.getItem("participantID");
    userDocRef = firestore.doc(db, "participants", savedID);
}


const sbmtBtn = document.getElementById("startButton");

if (sbmtBtn) { //Need to do if here because the startButton is only on the index.html page, not on the main.html page, so this code will throw an error if it runs on main.html.
    sbmtBtn.addEventListener("click", (event) => {
        event.preventDefault(); // Prevent the default form submission behavior

        const isChecked = document.getElementById("consentCheckbox").checked;
        if (!isChecked) {
            alert("Please check the consent checkbox before continuing.");
        return; // Stop further execution if the checkbox is not checked
    }

    sessionStorage.setItem("hasConsented", "true"); // Store the consent status in session storage
    window.location.href = "main.html"; // Redirect to the main page

    });
} 


const mapScenarios = [
    // Building 1
    {
        building: 1,
        condition: "ortho",
        href: "images/building1_ortho.png",
        src: "images/building1_ortho.png",
        alt: "Building 1 ortho",
        rel: "preload"
    },
    {
        building: 1,
        condition: "ortho_hill",
        href: "images/building1_ortho_hill.png",
        src: "images/building1_ortho_hill.png",
        alt: "Building 1 ortho hill",
        rel: "preload"
    },
    {
        building: 1,
        condition: "streets",
        href: "images/building1_streets.png",
        src: "images/building1_streets.png",
        alt: "Building 1 streets",
        rel: "preload"
    },
    {
        building: 1,
        condition: "streets_hill",
        href: "images/building1_streets_hill.png",
        src: "images/building1_streets_hill.png",
        alt: "Building 1 streets hill",
        rel: "preload"
    },

    // Building 2
    {
        building: 2,
        condition: "ortho",
        href: "images/building2_ortho.png",
        src: "images/building2_ortho.png",
        alt: "Building 2 ortho",
        rel: "preload"
    },
    {
        building: 2,
        condition: "ortho_hill",
        href: "images/building2_ortho_hill.png",
        src: "images/building2_ortho_hill.png",
        alt: "Building 2 ortho hill",
        rel: "preload"
    },
    {
        building: 2,
        condition: "streets",
        href: "images/building2_streets.png",
        src: "images/building2_streets.png",
        alt: "Building 2 streets",
        rel: "preload"
    },
    {
        building: 2,
        condition: "streets_hill",
        href: "images/building2_streets_hill.png",
        src: "images/building2_streets_hill.png",
        alt: "Building 2 streets hill",
        rel: "preload"
    },

    // Building 3
    {
        building: 3,
        condition: "ortho",
        href: "images/building3_ortho.png",
        src: "images/building3_ortho.png",
        alt: "Building 3 ortho",
        rel: "preload"
    },
    {
        building: 3,
        condition: "ortho_hill",
        href: "images/building3_ortho_hill.png",
        src: "images/building3_ortho_hill.png",
        alt: "Building 3 ortho hill",
        rel: "preload"
    },
    {
        building: 3,
        condition: "streets",
        href: "images/building3_streets.png",
        src: "images/building3_streets.png",
        alt: "Building 3 streets",
        rel: "preload"
    },
    {
        building: 3,
        condition: "streets_hill",
        href: "images/building3_streets_hill.png",
        src: "images/building3_streets_hill.png",
        alt: "Building 3 streets hill",
        rel: "preload"
    },

    // Building 4
    {
        building: 4,
        condition: "ortho",
        href: "images/building4_ortho.png",
        src: "images/building4_ortho.png",
        alt: "Building 4 ortho",
        rel: "preload"
    },
    {
        building: 4,
        condition: "ortho_hill",
        href: "images/building4_ortho_hill.png",
        src: "images/building4_ortho_hill.png",
        alt: "Building 4 ortho hill",
        rel: "preload"
    },
    {
        building: 4,
        condition: "streets",
        href: "images/building4_streets.png",
        src: "images/building4_streets.png",
        alt: "Building 4 streets",
        rel: "preload"
    },
    {
        building: 4,
        condition: "streets_hill",
        href: "images/building4_streets_hill.png",
        src: "images/building4_streets_hill.png",
        alt: "Building 4 streets hill",
        rel: "preload"
    },

    // Building 5
    {
        building: 5,
        condition: "ortho",
        href: "images/building5_ortho.png",
        src: "images/building5_ortho.png",
        alt: "Building 5 ortho",
        rel: "preload"
    },
    {
        building: 5,
        condition: "ortho_hill",
        href: "images/building5_ortho_hill.png",
        src: "images/building5_ortho_hill.png",
        alt: "Building 5 ortho hill",
        rel: "preload"
    },
    {
        building: 5,
        condition: "streets",
        href: "images/building5_streets.png",
        src: "images/building5_streets.png",
        alt: "Building 5 streets",
        rel: "preload"
    },
    {
        building: 5,
        condition: "streets_hill",
        href: "images/building5_streets_hill.png",
        src: "images/building5_streets_hill.png",
        alt: "Building 5 streets hill",
        rel: "preload"
    },

    // Building 6
    {
        building: 6,
        condition: "ortho",
        href: "images/building6_ortho.png",
        src: "images/building6_ortho.png",
        alt: "Building 6 ortho",
        rel: "preload"
    },
    {
        building: 6,
        condition: "ortho_hill",
        href: "images/building6_ortho_hill.png",
        src: "images/building6_ortho_hill.png",
        alt: "Building 6 ortho hill",
        rel: "preload"
    },
    {
        building: 6,
        condition: "streets",
        href: "images/building6_streets.png",
        src: "images/building6_streets.png",
        alt: "Building 6 streets",
        rel: "preload"
    },
    {
        building: 6,
        condition: "streets_hill",
        href: "images/building6_streets_hill.png",
        src: "images/building6_streets_hill.png",
        alt: "Building 6 streets hill",
        rel: "preload"
    }
];



//Fisher-Yates shuffle to randomize the order of the map scenarios (Or some other algorithm)



let currentMapScenario = 0; //I dont know why i dont have it as 1 here, should not matter but will try later, its just index --IT MATTERS IT SKIPS FIRST 0 INDEX IF NOT 0 HERE
let scenarioStartTime = 0; // Variable to track the time spent on each scenario

function updateMapScenario() {
    const scenario = mapScenarios[currentMapScenario];

    document.getElementById("mapLocation").innerHTML = 
    `<a href="${scenario.href}" target="_blank">
    <img src="${scenario.src}" alt="${scenario.alt}" 
    border="0" rel="${scenario.rel}">
    </a>`;

    document.getElementById("CurrentBuilding").textContent = `Building ${currentMapScenario + 1} of ${mapScenarios.length}`;

    scenarioStartTime = Date.now(); // Record the start time for the current scenario
}

function nextMapScenario() {
    currentMapScenario++;
    if (currentMapScenario < mapScenarios.length) {
        updateMapScenario();
    } else {
        alert("You have reached the last map scenario. Thank you for participating in the study and please respond to the questionnaire on the next page!");
        document.getElementById("SubmitButton").disabled = true;

        window.location.href = "thanks.html"; // Redirect to the thank you page

    }
}

if(document.getElementById("mapLocation")) {
    randomizeMapScenarios(mapScenarios); // Randomize the order of the map scenarios
    updateMapScenario();
} //Need to do if here because the mapLocation is only on the main.html page, not on the index.html page, so this code will throw an error if it runs on index.html.



async function submitPrediction() {
    
    const predictionInput = document.querySelector('input[name="floodPrediction"]:checked');
    if (!predictionInput) {
        alert("Please select a prediction before submitting.");
        return;
    }

    const confidenceInput = document.getElementById("confidenceSlider").value;
    if (!confidenceInput) {
        alert("Please select a confidence level before submitting.");
        return;
    }

    const commentsInput = document.getElementById("CommentBox").value.trim();


    const timeSpentSeconds = (Date.now() - scenarioStartTime) / 1000; // Calculate the time spent on the current scenario


    const scenario = mapScenarios[currentMapScenario];
    

    try {
        await firestore.setDoc(userDocRef, {
            responses: firestore.arrayUnion({
                map: currentMapScenario + 1, //same here, i dont know why i dont have it as 1 here, should not matter but will try later, its just index
                building: scenario.building,
                condition: scenario.condition,
                prediction: predictionInput.value,
                confidence: Number(confidenceInput),
                comments: commentsInput,
                timeSpentSeconds: timeSpentSeconds
            })
        }, { merge: true });
    } catch (error) {
        console.error("Error submitting prediction:", error);
        return;
    }

    nextMapScenario();

    //this gives the standard view for the next map scenario, with the comment box cleared, radio buttons unchecked, and confidence slider reset to 3.
    document.getElementById("CommentBox").value = "";

    document.querySelectorAll(
        'input[name="floodPrediction"]'
    ).forEach(radio => radio.checked = false);

    document.getElementById("confidenceSlider").value = 3;
}


window.submitPrediction = submitPrediction;



function randomizeMapScenarios(array) {
    let currentIndex = array.length;

    while (currentIndex !== 0) {
        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = 
        [array[randomIndex], array[currentIndex]];

    }
}

async function questionnaireSubmit(){
    if (!userDocRef){
        alert("No Participant session found");
        return;
    }

    const age = document.getElementById("ageInput").value.trim();
    const education = document.getElementById("UniversityProgramInput").value.trim();
    const confusingInfo = document.getElementById("confusingInformationInput").value.trim();
    const sufficientInfo = document.getElementById("sufficientInfoFuture").value.trim();
    const otherFeatures = document.getElementById("otherFeatures").value.trim();


    const gender = document.querySelector('input[name="gender"]:checked')?.value || "";
    const previousExperience = document.querySelector('input[name="previousExperience"]:checked')?.value || "";

    const mapFeatures = Array.from(
        document.querySelectorAll('input[name="MapFeatures"]:checked')
    ).map(cb => cb.value);

    try {
        await firestore.setDoc(userDocRef, {
            questionnaire: {
                age: age,
                gender: gender,
                education: education,
                previousExperience: previousExperience,
                confusingInformation: confusingInfo,
                helpfulMapFeatures: mapFeatures,
                sufficientInfoFuture: sufficientInfo,
                desiredOtherFeatures: otherFeatures,
                submittedAt: new Date().toISOString()
            }
        }, { merge: true });

        sessionStorage.removeItem("participantId");
        sessionStorage.removeItem("hasConsented");

        alert("Results saved!");
        window.location.href = "index.html"; //back to start

    } catch (error) {
        console.error("Error submitting the questionnaire!", error);
        alert("Something went wrong saving your answers. Please try again.");
    }
}

window.questionnaireSubmit = questionnaireSubmit;


