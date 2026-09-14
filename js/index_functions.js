$(document).ready(function(){
   $('.item').click(function(){
      src = $(this).find('a:first').attr('href');
      window.location.href = src;
   });
});