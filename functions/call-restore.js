// Quick script to call the restore function
const { initializeApp } = require('firebase/app');
const { getFunctions, httpsCallable, connectFunctionsEmulator } = require('firebase/functions');

const app = initializeApp({
  apiKey: "AIzaSyBJfGGK6UiTqlBvTNgegH-n4bslUVOUja8",
  authDomain: "c4k-events.firebaseapp.com",
  projectId: "c4k-events",
});

const functions = getFunctions(app);
const restoreCheckIns = httpsCallable(functions, 'restoreCheckIns');

console.log('Calling restoreCheckIns function...');

restoreCheckIns()
  .then((result) => {
    console.log('✓ Success!');
    console.log(result.data);
    process.exit(0);
  })
  .catch((error) => {
    console.error('✗ Error:', error.message);
    process.exit(1);
  });


