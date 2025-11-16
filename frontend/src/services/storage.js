export function saveProfile(profile){
  localStorage.setItem('ai_profile', JSON.stringify(profile));
}
export function loadProfile(){
  const p = localStorage.getItem('ai_profile');
  return p ? JSON.parse(p) : null;
}
