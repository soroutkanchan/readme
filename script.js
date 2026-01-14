const startButton = document.getElementById('startButton')
const stopButton = document.getElementById('stopButton')
const recoredVideo = document.getElementById('recoredVideo')

let mediaRecorded ;
let recoredChunks = []

async function startRecording (){
   try{
        const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const combinedStream = new MediaStream([
        ...screenStream.getTracks(),
        ...audioStream.getTracks()
        ]);
             mediaRecorded = new MediaRecorder(combinedStream);
             mediaRecorded.ondataavailable = event =>{
               if(event.data.size > 0){
                  recoredChunks.push(event.data)
        }
      }

     mediaRecorded.onstop = () => {
  const blob = new Blob(recoredChunks, { type: 'video/webm' });
  const videoURL = URL.createObjectURL(blob);
  recoredVideo.src = videoURL;
  const a = document.createElement('a');
  a.href = videoURL;
  a.download = 'recorded-screen.webm';
  a.click();
  recoredChunks = [];
};

      startButton.disabled = true;
      stopButton.disabled = false;
      mediaRecorded.start()

    
  }catch(eror){
         console.log("eror is ");
  }
}
function stopRecording(){
    if(mediaRecorded.state === 'recording'){
       mediaRecorded.stop()
       startButton.disabled = false;
       stopButton.disabled = true;
       recordedChunks = []

  }
}

startButton.addEventListener('click', startRecording)
stopButton.addEventListener('click', stopRecording)