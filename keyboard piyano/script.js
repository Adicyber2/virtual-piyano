let body=document.querySelector('body')
let whites=document.querySelectorAll('.white')
let black=document.querySelectorAll('.black')
 let sound={
  KeyA:"audio/28.mp3",
  KeyB:"audio/29.mp3",
  KeyC:"audio/40.mp3",
  KeyD:"audio/30.mp3",
  KeyE:"audio/37.mp3",
  KeyF:"audio/31.mp3",
  KeyG:"audio/42.mp3",
  KeyH:"audio/47.mp3",
  KeyM:"audio/50.mp3",
  KeyN:"audio/44.mp3",
  KeyK:"audio/49.mp3",
  KeyR:"audio/60.mp3",
  KeyQ:"audio/57.mp3",
  KeyL:"audio/63.mp3",
  KeyT:"audio/55.mp3",
  KeyY:"audio/45.mp3",
  KeyO:"audio/62.mp3",
  KeyV:"audio/51.mp3",
  KeyI:"audio/44.mp3",
  KeyS:"audio/57.mp3",


}

body.addEventListener('keydown',function(elem){
  var key=elem.code
 var audio=new Audio(sound[key])
  audio.play()

  

})



