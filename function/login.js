

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Google provider
const googleProvider = new firebase.auth.GoogleAuthProvider();

// Facebook provider
const facebookProvider = new firebase.auth.FacebookAuthProvider();

// Apple provider (requires additional setup)
const appleProvider = new firebase.auth.OAuthProvider('apple.com');

// Google login function
document.getElementById('googleLoginBtn').onclick = function(event) {
    event.preventDefault();
    auth.signInWithPopup(googleProvider)
        .then((result) => {
            const user = result.user;
            console.log('Google User Info:', user);
            // Redirect or perform actions after successful login
        })
        .catch((error) => {
            console.error('Error during Google login:', error);
        });
};

// Facebook login function
document.getElementById('facebookLoginBtn').onclick = function(event) {
    event.preventDefault();
    auth.signInWithPopup(facebookProvider)
        .then((result) => {
            const user = result.user;
            console.log('Facebook User Info:', user);
            // Redirect or perform actions after successful login
        })
        .catch((error) => {
            console.error('Error during Facebook login:', error);
        });
};

// Apple login function
document.getElementById('appleLoginBtn').onclick = function(event) {
    event.preventDefault();
    auth.signInWithPopup(appleProvider)
        .then((result) => {
            const user = result.user;
            console.log('Apple User Info:', user);
            // Redirect or perform actions after successful login
        })
        .catch((error) => {
            console.error('Error during Apple login:', error);
        });
}          