var $grid =$('.xgrid').isotope({})


$('.filter-button').on('click','button',function(){
    var filtervalue = $(this).attr('data-filter')
    $grid.isotope({ filter : filtervalue})
})
// model

  // عند الضغط على "إنشاء حساب جديد"
  document.getElementById("goToRegister").addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("forgetForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
  });

  // عند الضغط على "العودة لتسجيل الدخول"
  document.getElementById("goToLogin").addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("forgetForm").style.display = "none";

    document.getElementById("loginForm").style.display = "block";
  });
 document.getElementById("forget").addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "none";
   
     document.getElementById("forgetForm").style.display = "block";
  });
 document.getElementById("loginGo").addEventListener("click", function (e) {
    e.preventDefault();
   document.getElementById("registerForm").style.display = "none";
    document.getElementById("forgetForm").style.display = "none";

    document.getElementById("loginForm").style.display = "block";
  });





 /* button end padge */
window.addEventListener("scroll", function () {
  const btn = document.querySelector(".back-to-top");
  if (window.scrollY > 300) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
});

document.querySelector(".back-to-top").addEventListener("click", function (e) {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

