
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
const userDocRef = firestore.doc(firestore.collection(db, "participants"));


const mapScenarios = [

    // Building 1
    {
        building: 1,
        condition: "ortho",
        href: "https://ibb.co/bhcjzb8",
        src: "https://i.ibb.co/W9mNgVY/Building1-ortho.jpg",
        alt: "Building1 ortho",
        rel: "preload"
    },
    {
        building: 1,
        condition: "ortho_hill",
        href: "https://ibb.co/SwMh4HNQ",
        src: "https://i.ibb.co/yFZwcK0h/Building1-ortho-hill.jpg",
        alt: "Building1 ortho hill",
        rel: "preload"
    },
    {
        building: 1,
        condition: "topo",
        href: "https://ibb.co/7NjJyNms",
        src: "https://i.ibb.co/rfFGyfrD/Building1-topo.jpg",
        alt: "Building1 topo",
        rel: "preload"
    },
    {
        building: 1,
        condition: "topo_hill",
        href: "https://ibb.co/7dyzHdYs",
        src: "https://i.ibb.co/DHKbNHV0/Building1-topo-hill.jpg",
        alt: "Building1 topo hill",
        rel: "preload"
    },

    // Building 2
    {
        building: 2,
        condition: "ortho",
        href: "https://ibb.co/YBsJYFRR",
        src: "https://i.ibb.co/7tmB8dYY/Building2-ortho.jpg",
        alt: "Building2 ortho",
        rel: "preload"
    },
    {
        building: 2,
        condition: "ortho_hill",
        href: "https://ibb.co/VpkrcSrT",
        src: "https://i.ibb.co/PzV3vh3g/Building2-ortho-hill.jpg",
        alt: "Building2 ortho hill",
        rel: "preload"
    },
    {
        building: 2,
        condition: "topo",
        href: "https://ibb.co/CCqZyrg",
        src: "https://i.ibb.co/mZmwKxk/Building2-topo.jpg",
        alt: "Building2 topo",
        rel: "preload"
    },
    {
        building: 2,
        condition: "topo_hill",
        href: "https://ibb.co/7f3M3pm",
        src: "https://i.ibb.co/cBWfW8n/Building2-topo-hill.jpg",
        alt: "Building2 topo hill",
        rel: "preload"
    },

    // Building 3
    {
        building: 3,
        condition: "ortho",
        href: "https://ibb.co/FbqWBFj0",
        src: "https://i.ibb.co/d0JcQRzL/Building3-ortho.jpg",
        alt: "Building3 ortho",
        rel: "preload"
    },
    {
        building: 3,
        condition: "ortho_hill",
        href: "https://ibb.co/YFrq7770",
        src: "https://i.ibb.co/7d96JJJk/Building3-ortho-hill.jpg",
        alt: "Building3 ortho hill",
        rel: "preload"
    },
    {
        building: 3,
        condition: "topo",
        href: "https://ibb.co/vxxk5Sk3",
        src: "https://i.ibb.co/N66KhMK9/Building3-topo.jpg",
        alt: "Building3 topo",
        rel: "preload"
    },
    {
        building: 3,
        condition: "topo_hill",
        href: "https://ibb.co/y3cYJZr",
        src: "https://i.ibb.co/JhwyPG9/Building3-topo-hill.jpg",
        alt: "Building3 topo hill",
        rel: "preload"
    },

    // Building 4
    {
        building: 4,
        condition: "ortho",
        href: "https://ibb.co/zWhVGZWs",
        src: "https://i.ibb.co/gbMZzJby/Building4-ortho.jpg",
        alt: "Building4 ortho",
        rel: "preload"
    },
    {
        building: 4,
        condition: "ortho_hill",
        href: "https://ibb.co/mF8DyKbh",
        src: "https://i.ibb.co/n8Cg1y6Q/Building4-ortho-hill.jpg",
        alt: "Building4 ortho hill",
        rel: "preload"
    },
    {
        building: 4,
        condition: "topo",
        href: "https://ibb.co/jn3DPdw",
        src: "https://i.ibb.co/s8sqdh1/Building4-topo.jpg",
        alt: "Building4 topo",
        rel: "preload"
    },
    {
        building: 4,
        condition: "topo_hill",
        href: "https://ibb.co/wjYDnmQ",
        src: "https://i.ibb.co/FCnGQTY/Building4-topo-hill.jpg",
        alt: "Building4 topo hill",
        rel: "preload"
    },

    // Building 5
    {
        building: 5,
        condition: "ortho",
        href: "https://ibb.co/k2WLFV56",
        src: "https://i.ibb.co/Sw9kpD57/Building5-ortho.jpg",
        alt: "Building5 ortho",
        rel: "preload"
    },
    {
        building: 5,
        condition: "ortho_hill",
        href: "https://ibb.co/SDhCnW8f",
        src: "https://i.ibb.co/vC7nPgGX/Building5-ortho-hill.jpg",
        alt: "Building5 ortho hill",
        rel: "preload"
    },
    {
        building: 5,
        condition: "topo",
        href: "https://ibb.co/Zz1nC8rZ",
        src: "https://i.ibb.co/KxzMHqg1/Building5-topo.jpg",
        alt: "Building5 topo",
        rel: "preload"
    },
    {
        building: 5,
        condition: "topo_hill",
        href: "https://ibb.co/gM6bDmNF",
        src: "https://i.ibb.co/Y7b4tPmT/Building5-topo-hill.jpg",
        alt: "Building5 topo hill",
        rel: "preload"
    },

    // Building 6
    {
        building: 6,
        condition: "ortho",
        href: "https://ibb.co/kjj3J9B",
        src: "https://i.ibb.co/snn5C6R/Building6-ortho.jpg",
        alt: "Building6 ortho",
        rel: "preload"
    },
    {
        building: 6,
        condition: "ortho_hill",
        href: "https://ibb.co/W4zc6VHC",
        src: "https://i.ibb.co/8Lxj0Ymk/Building6-ortho-hill.jpg",
        alt: "Building6 ortho hill",
        rel: "preload"
    },
    {
        building: 6,
        condition: "topo",
        href: "https://ibb.co/39rGq546",
        src: "https://i.ibb.co/rR7TSKF8/Building6-topo.jpg",
        alt: "Building6 topo",
        rel: "preload"
    },
    {
        building: 6,
        condition: "topo_hill",
        href: "https://ibb.co/v6nZGqvh",
        src: "https://i.ibb.co/mVW6wTF0/Building6-topo-hill.jpg",
        alt: "Building6 topo hill",
        rel: "preload"
    }
];

//Fisher-Yates shuffle to randomize the order of the map scenarios (Or some other algorithm)



let currentMapScenario = 0; //I dont know why i dont have it as 1 here, should not matter but will try later, its just index

function updateMapScenario() {
    const scenario = mapScenarios[currentMapScenario];

    document.getElementById("mapLocation").innerHTML = 
    `<a href="${scenario.href}" target="_blank">
    <img src="${scenario.src}" alt="${scenario.alt}" 
    border="0" rel="${scenario.rel}">
    </a>`;

    document.getElementById("CurrentBuilding").textContent = `Building ${currentMapScenario + 1} of ${mapScenarios.length}`;

}

function nextMapScenario() {
    currentMapScenario++;
    if (currentMapScenario < mapScenarios.length) {
        updateMapScenario();
    } else {
        alert("You have reached the last map scenario. Thank you for participating in the study!");
        document.getElementById("SubmitButton").disabled = true;
    }
}

updateMapScenario();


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
    if (!commentsInput) {
        alert("Please provide comments before submitting.");
        return;
    }


    const scenario = mapScenarios[currentMapScenario];
    

    try {
        await firestore.setDoc(userDocRef, {
            responses: firestore.arrayUnion({
                map: currentMapScenario + 1, //same here, i dont know why i dont have it as 1 here, should not matter but will try later, its just index
                building: scenario.building,
                condition: scenario.condition,
                prediction: predictionInput.value,
                confidence: Number(confidenceInput),
                comments: commentsInput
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




/*function randomizeMapScenarios(array) {
    let currentIndex = array.length;

    while (currentIndex !== 0) {
        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = 
        [array[randomIndex], array[currentIndex]];

        //This if for a integer array, but should work for an array of objects but might need to be adjusted...
    }
}*/











