const SOS_URL = 'http://localhost:5000/api/sos_alert';

const testData = {
  userPhone: '+917389234779',
  name: 'Sunita Devi (TEST)'
};

console.log('🚀 Triggering TEST SOS Call to:', SOS_URL);
console.log('📦 Sending Data:', testData);

fetch(SOS_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(testData)
})
.then(async (res) => {
  const data = await res.json();
  if (res.ok) {
    console.log('✅ SUCCESS! Call SID:', data.sid);
    console.log('📱 CHECK YOUR PHONE NOW! It should be ringing.');
  } else {
    console.error('❌ FAILED:', data.error);
  }
})
.catch(err => {
  console.error('🔥 SERVER UNREACHABLE! Is the backend running?');
  console.error(err.message);
});
