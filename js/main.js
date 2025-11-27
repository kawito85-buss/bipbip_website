// Main JS file - currently small since this is a static site
document.addEventListener('DOMContentLoaded', function(){
  // Example: scroll to anchor smooth behavior
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
    });
  });
});
