//   const [lastScrollTop, lastScrollTop_f] = useState(0);


// window.addEventListener('scroll', function() {
//   const navbar = document.querySelector('.navbar');
//   const currentScroll = window.scrollY;


//   if(currentScroll > lastScrollTop && currentScroll > 100 ) {
//    console.log("down")
//     navbar.classList.add('scrolled-down');
//     navbar.classList.remove('scrolled-up');

//   }  else if (currentScroll < lastScrollTop && currentScroll > 100 ) {
//     console.log("up")
//      navbar.classList.add('scrolled-up');
//     navbar.classList.remove('scrolled-down');
//   }
//   lastScrollTop_f(currentScroll)
// });



    // navbar.classList.add('scrolled-down');
    // navbar.classList.remove('scrolled-up');



      //   navbar.classList.add('scrolled-up');
  //  navbar.classList.remove('scrolled-down');



  
// let lastScrollTop = 0; // Store the last scroll position

// window.addEventListener('scroll', function() {
//   let currentScroll = window.scrollY || document.documentElement.scrollTop;
//   const navbar = document.querySelector('.navbar');

//   if (currentScroll > lastScrollTop) {
//     // User scrolled down
//     console.log('down');
//     //  navbar.classList.add('scrolled-down');
//     // navbar.classList.remove('scrolled-up');
//     // setVisible(false);
//   } else if (currentScroll < lastScrollTop) {
//     // User scrolled up
//     console.log('up');
//   //    navbar.classList.add('scrolled-up');
//   //  navbar.classList.remove('scrolled-down');
//   //  setVisible(true);
//   }

//   // Update lastScrollTop to the current position
//   lastScrollTop = currentScroll ; // Prevent negative values
// });
