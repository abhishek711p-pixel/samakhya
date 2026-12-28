(() => {
 const labels={'/enquire/':'Enquire about a program','/login/':'Log in','/register/':'Create an account','/dashboard/':'Open your dashboard','/jobs/view/':'View this job','/venture-studio/apply/':'Apply to Launchpad','/resume/':'Open the resume service'};
 const label=labels[location.pathname]||'Continue to the official service';
 document.querySelector('#service-title').textContent=label;
 const link=document.querySelector('#live-service-link');
 link.href='https://samkhyaacademy.com'+location.pathname+location.search+location.hash;
 link.textContent=label+' on SamkhyaAcademy ↗';
})();